# AI Inventory Assistant

A professional MERN stack application designed to manage inventory with AI-driven insights, proactive recommendations, and centralized error handling.

## 🚀 Features

- **AI Insights**: Context-aware analysis of inventory trends and risks.
- **Inventory Management**: Full CRUD operations for products and stock.
- **Proactive Recommendations**: AI-generated business suggestions based on stock levels.
- **Professional Error Handling**: Centralized backend middleware and user-friendly frontend notifications.
- **Modern UI**: Built with React and Tailwind CSS for a premium user experience.

## 🛠️ Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Lucide React (Icons), Sonner (Toasts)
- **Backend**: Node.js, Express.js
- **Database**: MongoDB
- **AI**: OpenAI API (GPT models)

## 📋 Prerequisites

- Node.js (v16+)
- npm or yarn
- MongoDB Atlas account or local MongoDB instance
- OpenAI API Key

## ⚙️ Installation & Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "AI Inventory Assistant"
   ```

2. **Install Dependencies**
   Install dependencies for the root, server, and client:
   ```bash
   # Root dependencies (concurrently)
   npm install

   # Server dependencies
   cd Server && npm install

   # Client dependencies
   cd ../Client && npm install
   ```

3. **Environment Variables**
   Create a `.env` file in the `Server` directory and add the following:
   ```env
   PORT=5000
   MONGO_URI=your_mongodb_connection_string
   OPENAI_API_KEY=your_openai_api_key
   OPENAI_MODEL=gpt-5.4-mini
   CLIENT_URL=http://localhost:5173
   NODE_ENV=development
   ```

## 🏃‍♂️ Running the Project

You can start both the backend and frontend simultaneously from the root directory using a single command:

```bash
npm run dev
```

This command uses `concurrently` to run:
- **Backend**: `http://localhost:5000`
- **Frontend**: `http://localhost:5173`

---

Developed with ❤️ for intelligent inventory management.
