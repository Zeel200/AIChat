# 🤖 AI Prompt App (Frontend Engineer Assessment)

This project is a lightweight AI-integrated web application built as part of a Frontend Engineer technical assessment.  
The app allows a user to enter a prompt, submit it to an AI API through a secure backend, and display the AI-generated response with proper loading and error handling.

---

## 🚀 Tech Stack

Frontend:
- React (Create React App)
- JavaScript (ES6)
- HTML / CSS

Backend:
- Node.js
- Express.js
- OpenAI API

---

## 🧠 Architecture

The application uses a client–server architecture to keep the OpenAI API key secure.

React Frontend (localhost:3000)  
→ Express Backend (localhost:5000)  
→ OpenAI API

The frontend communicates with the backend using a CRA proxy to avoid CORS and CSP issues.

---

## 📁 Project Structure

cognizant-ai-app/
├── src/
│   ├── components/
│   │   ├── PromptForm.js
│   │   └── ResponseBox.js
│   ├── services/
│   │   └── AiService.js
│   ├── App.js
│   ├── index.js
│   └── index.css
│
├── server/
│   ├── index.js
│   ├── package.json
│   └── .env
│
├── package.json
└── README.md

---

## ⚙️ Setup Instructions

### 1. Install frontend dependencies

From the project root:

npm install

---

### 2. Setup backend

Navigate to the server folder:

cd server  
npm install

Create a `.env` file inside the `server` folder and add:

OPENAI_API_KEY=your_openai_api_key_here

---

### 3. Start backend server

cd server  
node index.js

You should see:

Server running on http://localhost:5000

---

### 4. Configure proxy (IMPORTANT)

In the root `package.json`, add:

"proxy": "http://localhost:5000"

This allows the frontend to call the backend without CORS or CSP issues.

---

### 5. Start frontend

From the project root:

npm start

The app will run at:

http://localhost:3000

---

## 🔌 API Endpoint

POST /api/ask

Request body:
{
  "prompt": "Hey"
}

Response:
{
  "reply": "Hey! How can I help you today?"
}

---

## ✨ Features

- Prompt input and submit button
- AI-generated response display
- Loading state while fetching data
- Error handling for failed requests
- Secure API key handling via backend
- Clean and modular component structure

---

## 🛠 Common Issues

- Module not found: Ensure file names and imports match exact casing
- Proxy error (ECONNREFUSED): Ensure backend is running on port 5000
- Missing OpenAI API key: Ensure `.env` exists and backend is restarted

---

## 💡 Design Decisions

- OpenAI calls are handled on the backend to protect API keys
- Service layer separates API logic from UI components
- CRA proxy used to avoid cross-origin and CSP issues
- Simple UI focused on clarity and functionality

---

## 👨‍💻 Author

Zeel Patel
