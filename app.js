document.addEventListener('DOMContentLoaded', () => {
    // --- State Variables ---
    let questions = [];
    let currentQuestionIndex = 0;
    
    // WebRTC connection and recording variables
    let stream = null;
    let mediaRecorder = null;
    let recordedChunks = [];
    
    // --- DOM Elements ---
    const fileInput = document.getElementById('questionsFile');
    const questionText = document.getElementById('questionText');
    const questionCounter = document.getElementById('questionCounter');
    const prevBtn = document.getElementById('prevBtn');
    const nextBtn = document.getElementById('nextBtn');
    const fileLabelText = document.querySelector('.file-label span');
    
    const webcamVideo = document.getElementById('webcamVideo');
    const startRecBtn = document.getElementById('startRecBtn');
    const stopRecBtn = document.getElementById('stopRecBtn');
    const downloadBtn = document.getElementById('downloadBtn');
    const recIndicator = document.getElementById('recIndicator');

    // --- 1. webcam setup ---
    async function initWebcam() {
        try {
            stream = await navigator.mediaDevices.getUserMedia({ video: true, audio: true });
            webcamVideo.srcObject = stream;
        } catch (err) {
            console.error("Error accessing webcam: ", err);
            alert("Could not access webcam. Please ensure permissions are granted.");
        }
    }
    initWebcam();

    // --- 2. Questions Upload & Parsing ---
    fileInput.addEventListener('change', (e) => {
        const file = e.target.files[0];
        if (!file) return;

        fileLabelText.textContent = `Loaded: ${file.name}`;
        
        const reader = new FileReader();
        reader.onload = function(e) {
            const content = e.target.result;
            parseQuestions(content);
        };
        reader.readAsText(file);
    });

    function parseQuestions(text) {
        // Split by lines
        const lines = text.split('\n');
        
        // Regex to match lines starting with a number (1., 2.) or alphabet (A., B., a.)
        const questionRegex = /^([0-9]+\.|\w\.)/i;
        
        questions = [];
        let currentQuestion = "";

        for (let line of lines) {
            const trimmed = line.trim();
            if(!trimmed) continue;

            if (questionRegex.test(trimmed)) {
                if (currentQuestion) {
                    questions.push(currentQuestion);
                }
                currentQuestion = trimmed;
            } else {
                // If the line doesn't match the regex, and we already have a question started,
                // it might be a continuation of the previous question.
                if (currentQuestion) {
                    currentQuestion += " " + trimmed;
                } else {
                    // Fallback to treat the first line as a question even if improperly formatted
                    currentQuestion = trimmed;
                }
            }
        }
        if (currentQuestion) {
            questions.push(currentQuestion);
        }

        if (questions.length === 0) {
            // Fallback: If regex didn't match anything, just treat non-empty lines as questions
            questions = lines.filter(line => line.trim().length > 0);
        }

        if (questions.length > 0) {
            currentQuestionIndex = 0;
            updateQuestionUI();
        } else {
            questionText.textContent = "No valid questions found in file.";
        }
    }

    function updateQuestionUI() {
        questionText.textContent = questions[currentQuestionIndex];
        questionCounter.textContent = `${currentQuestionIndex + 1} / ${questions.length}`;
        
        prevBtn.disabled = currentQuestionIndex === 0;
        nextBtn.disabled = currentQuestionIndex === questions.length - 1;
    }

    prevBtn.addEventListener('click', () => {
        if (currentQuestionIndex > 0) {
            currentQuestionIndex--;
            updateQuestionUI();
        }
    });

    nextBtn.addEventListener('click', () => {
        if (currentQuestionIndex < questions.length - 1) {
            currentQuestionIndex++;
            updateQuestionUI();
        }
    });


    // --- 3. Recording Logic ---
    startRecBtn.addEventListener('click', () => {
        if (!stream) {
            alert("Webcam not available!");
            return;
        }

        recordedChunks = [];
        const options = { mimeType: 'video/webm; codecs=vp9' };
        
        try {
            mediaRecorder = new MediaRecorder(stream, options);
        } catch (e) {
            console.error("MediaRecorder err:", e);
            mediaRecorder = new MediaRecorder(stream); // fallback to default
        }

        mediaRecorder.ondataavailable = function(e) {
            if (e.data.size > 0) {
                recordedChunks.push(e.data);
            }
        };

        mediaRecorder.onstop = function() {
            downloadBtn.disabled = false;
        };

        mediaRecorder.start();
        
        // UI Updates
        startRecBtn.disabled = true;
        stopRecBtn.disabled = false;
        downloadBtn.disabled = true;
        recIndicator.classList.add('active');
    });

    stopRecBtn.addEventListener('click', () => {
        if (mediaRecorder && mediaRecorder.state !== 'inactive') {
            mediaRecorder.stop();
            
            // UI Updates
            startRecBtn.disabled = false;
            stopRecBtn.disabled = true;
            recIndicator.classList.remove('active');
        }
    });

    downloadBtn.addEventListener('click', () => {
        if (recordedChunks.length === 0) return;

        const blob = new Blob(recordedChunks, { type: 'video/webm' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        
        document.body.appendChild(a);
        a.style = 'display: none';
        a.href = url;
        
        // Include question number in filename if available
        const qNum = currentQuestionIndex + 1;
        a.download = `interview_answer_Q${qNum}.webm`;
        a.click();
        
        // Cleanup
        window.URL.revokeObjectURL(url);
    });
});
