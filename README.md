# PR Ready – First Pull Request Checklist

## Problem Statement

Beginners contributing to open-source projects may feel confused about the steps involved in creating their first pull request. They may forget important tasks such as reading contribution guidelines, creating a separate branch, testing changes, or writing a clear pull request description.

## Our Solution

PR Ready is a simple, interactive checklist that helps beginners track the essential steps before submitting their first pull request. It also includes an AI-powered advisor that provides personalised suggestions based on the user's checklist progress.

## Features

- Seven essential pull request preparation tasks.
- Interactive checkboxes to track completed tasks.
- Automatic progress bar and task counter.
- Readiness summary that updates as tasks are completed.
- Reset button to start again.
- **AI PR Readiness Advisor** that analyses checklist progress and provides beginner-friendly suggestions for the remaining tasks.

## Technologies Used

- HTML
- CSS
- JavaScript
- Node.js
- Express.js
- OpenRouter API

## AI Model Used for Building

**Qwen2.5-Coder-3B-Instruct**

Hugging Face: https://huggingface.co/Qwen/Qwen2.5-Coder-3B-Instruct

The project was developed with the help of this open-source coding model through Ollama.

## AI Feature

The AI PR Readiness Advisor uses the OpenRouter API with the `openrouter/free` model router.

It takes the user's checklist progress and remaining tasks as input and generates personalised, beginner-friendly advice to help them prepare their first pull request.

## How to Run

### 1. Clone the repository

```bash
git clone https://github.com/la-li07/sosc-challenge-2.git
```

### 2. Open the project folder

```bash
cd sosc-challenge-2
```

### 3. Install dependencies

Make sure Node.js and npm are installed, then run:

```bash
npm install
```

### 4. Configure the API key

Create a file named `.env` in the project root directory and add your OpenRouter API key:

```env
OPENROUTER_API_KEY=your_api_key_here
```

Replace `your_api_key_here` with your own API key.

**Important:** Never upload or share your `.env` file or API key. The `.gitignore` file excludes it from Git.

### 5. Start the server

```bash
node server.js
```

### 6. Open the application

Visit the following URL in your browser:

```text
http://localhost:3000
```

You can now use the interactive checklist and AI PR Readiness Advisor.

**Note:** The AI feature depends on OpenRouter availability and the limits or pricing of the selected model. Check the provider's current terms before use.

## Screenshots

### AI PR Readiness Advisor
![AI PR Readiness Advisor](screenshots/ai-pr-readiness-advisor.png)
