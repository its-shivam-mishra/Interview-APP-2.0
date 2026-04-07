# Self Interview App

Welcome to the Self Interview App! This project provides a simple, highly visual, and entirely local web interface to help you practice answering interview questions. 

## Features

- **No Installation Required**: This application is a fully static webpage built exclusively with standard HTML, CSS, and Vanilla Javascript. It runs anywhere without a server.
- **Dynamic Question Loading**: Upload your own interview questions via a plain text (`.txt`) file.
- **Integrated Webcam Recording**: Uses your device browser's native `MediaRecorder` API to capture video responses directly on the screen.
- **Local Video Download**: When you stop a recording, you can download the clip securely to your device as a `.webm` file natively.
- **Premium Design Aesthetics**: Enjoy an animated, beautiful interface supporting "dark mode" styling, dynamic gradient blobs, and frosted glass effects (Glassmorphism).

## How to use

1. **Open the App**: Simply navigate to this directory and double-click `index.html` to open it in your web browser (Chrome, Edge, Safari, Firefox).
2. **Grant Permissions**: Your browser may ask for permission to use your Camera and Microphone. Be sure to hit "Allow".
3. **Upload Questions**: Click the **Upload Questions (.txt)** area on the left and select your question bank.
4. **Practice Interview**:
    - Your questions will appear on the card. Use `Next` and `Previous` to navigate.
    - Click **Start Recording** to start filming your answer.
    - Click **Stop Recording** when finished.
    - Click **Download Video** to save the recording. It's stored locally and not sent to any servers.

## Question File Format (`.txt`)

You must use numbers or phonetic letters (e.g., A., 1., a.) at the start of the line for the app to detect each individual question properly. For example, your `.txt` document should look like this:

```
1. What is your greatest strength?
2. Why do you want to work for our company?
A. Tell me about a time you overcame a conflict at work.
B. Where do you see yourself in 5 years?
```

## Technologies Used

- HTML5
- CSS3 (Variables, Flexbox, CSS Grid)
- JavaScript (MediaRecorder UI, FileReaderAPI)
