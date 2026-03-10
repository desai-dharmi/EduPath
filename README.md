# EduPath

EduPath is a comprehensive platform designed to guide students through their educational and career journeys. It provides personalized recommendations, aptitude tests, college and scholarship directories, and career path exploration.

## 🚀 Features

- **Personalized Dashboard**: A centralized hub for tracking progress and accessing key tools.
- **Aptitude Quiz**: Interactive quizzes to help students discover their strengths and interests.
- **Career Exploration**: Detailed information on various career paths and required educational steps.
- **College Directory**: Browse and filter through a wide range of colleges and universities.
- **Scholarship Finder**: Discover financial aid opportunities tailored to student profiles.
- **Interactive Timeline**: A project roadmap and milestone tracker for educational planning.
- **AI Career Chatbot**: Instant guidance and answers to career-related questions.

## 🛠️ Technology Stack

### Frontend
- **Framework**: React with Vite
- **Styling**: Tailwind CSS & shadcn/ui
- **State Management**: React Query & Context API
- **Routing**: React Router DOM
- **Icons**: Lucide React
- **Charts**: Recharts

### Backend
- **Runtime**: Node.js
- **Framework**: Express.js
- **Database**: Supabase (PostgreSQL)
- **Authentication**: Supabase Auth
- **Security**: CORS, Express Rate Limit

## 📋 Project Structure

```text
EduPath/
├── backend/            # Express.js server and API logic
│   ├── controllers/    # Request handlers
│   ├── routes/         # API endpoint definitions
│   ├── middleware/     # Custom middleware (auth, error handling)
│   └── server.js       # Entry point for the backend
├── src/                # React frontend source code
│   ├── components/     # Reusable UI components
│   ├── pages/          # Page-level components
│   ├── contexts/       # React Context providers
│   └── App.tsx         # Main application component
├── public/             # Static assets
└── index.html          # HTML entry point
```

## ⚙️ Getting Started

### Prerequisites
- [Node.js](https://nodejs.org/) (v18 or higher recommended)
- [npm](https://www.npmjs.com/) or [Bun](https://bun.sh/)

### Installation

1. **Clone the repository:**
   ```bash
   git clone <repository-url>
   cd EduPath
   ```

2. **Install Frontend Dependencies:**
   ```bash
   npm install
   ```

3. **Install Backend Dependencies:**
   ```bash
   cd backend
   npm install
   cd ..
   ```

### Configuration

Create a `.env` file in the root directory (for frontend) and another in the `backend` directory (for backend API keys) based on the provided environment variables.

### Running the Project

#### 1. Start the Backend Server
```bash
cd backend
npm run dev
```
The server will typically run on `http://localhost:5000`.

#### 2. Start the Frontend Development Server
Open a new terminal window/tab:
```bash
# From the root directory
npm run dev
```
The application will be accessible at `http://localhost:8080` (or the port specified by Vite).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is licensed under the ISC License.
