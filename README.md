# Actor-Action

This is a Next.js application built in Firebase Studio that allows you to interact with and manage AI characters.

## Getting Started

The main application logic starts in `src/app/page.tsx`.

## Running Locally for Testing

To run this application on your local machine outside of the Firebase Studio environment, follow these steps:

### Prerequisites

*   **Node.js**: Make sure you have Node.js installed (version 20 or later is recommended). You can download it from [nodejs.org](https://nodejs.org/).
*   **npm**: npm (Node Package Manager) is included with Node.js.

### 1. Install Dependencies

Navigate to the root directory of the project in your terminal and run the following command to install all the necessary packages:

```bash
npm install
```

### 2. Set Up Environment Variables

The application uses Google's Generative AI models via Genkit. You'll need an API key to use them.

1.  Create a file named `.env` in the root of your project.
2.  Obtain an API key for the Gemini API from [Google AI Studio](https://aistudio.google.com/app/apikey).
3.  Add the following line to your `.env` file, replacing `YOUR_API_KEY` with the key you obtained:

```
GEMINI_API_KEY=YOUR_API_KEY
```

### 3. Run the Application

I've added a convenient script to run both the Next.js frontend and the Genkit AI flows at the same time.

Open a terminal in the project's root directory and run:

```bash
npm run dev:local
```

This command will start both the web application (on `http://localhost:9002`) and the AI services it depends on. Once it's running, you can open your browser to use the application.
