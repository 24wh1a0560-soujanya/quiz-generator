# AI-Powered Quiz Generator from PowerPoint

Transform any PowerPoint presentation into an interactive, scored multiple-choice quiz powered by AI.

## Features

- **📤 PPT Upload** - Drag-and-drop or file picker for .pptx files
- **⚙️ Quiz Configuration** - Choose question count (5-30) and difficulty (Simple/Medium/Complex)
- **🤖 AI MCQ Generation** - Uses OpenAI GPT-4o to generate relevant questions from slide content
- **📝 Interactive Quiz** - One question at a time with timer, navigation, progress bar
- **📊 Results & Feedback** - Score, percentage, detailed explanations, correct/wrong highlights
- **🌙 Dark Mode** - Toggle between light and dark themes
- **📱 Responsive** - Mobile-friendly design

## Tech Stack

| Layer    | Technology                    |
|----------|-------------------------------|
| Frontend | React (Vite) + Tailwind CSS + Axios |
| Backend  | Python FastAPI                |
| AI       | OpenAI API (GPT-4o)           |
| Parsing  | python-pptx                   |

## Project Structure

```
quiz-generator/
├── frontend/                    # React + Vite frontend
│   ├── src/
│   │   ├── components/
│   │   │   ├── Upload.jsx       # PPT upload with drag-drop
│   │   │   ├── QuizConfig.jsx   # Question count & difficulty config
│   │   │   ├── Quiz.jsx         # Interactive quiz with timer
│   │   │   └── Results.jsx      # Score, feedback, explanations
│   │   ├── App.jsx              # Main app with step management
│   │   ├── api.js               # Axios API client
│   │   ├── main.jsx             # Entry point
│   │   └── index.css            # Tailwind + custom styles
│   ├── index.html
│   ├── package.json
│   ├── vite.config.js
│   ├── tailwind.config.js
│   └── postcss.config.js
│
├── backend/                     # Python FastAPI backend
│   ├── main.py                  # FastAPI server with endpoints
│   ├── services/
│   │   ├── ppt_parser.py        # Extract text from PPTX
│   │   └── quiz_generator.py    # AI quiz generation via OpenAI
│   ├── requirements.txt
│   └── .env                     # OpenAI API key
│
└── README.md
```

## Setup & Installation

### Prerequisites
- Node.js 18+ and npm
- Python 3.9+
- OpenAI API key

### 1. Backend Setup

```bash
cd quiz-generator/backend

# Install Python dependencies
pip install -r requirements.txt

# Create .env file with your OpenAI API key
# Edit .env:
OPENAI_API_KEY=sk-your-openai-api-key-here

# Start the backend server
uvicorn main:app --reload --port 8000
```

Backend will run at: `http://localhost:8000`

### 2. Frontend Setup

```bash
cd quiz-generator/frontend

# Install Node dependencies
npm install

# Start the dev server
npm run dev
```

Frontend will run at: `http://localhost:5173`

## API Endpoints

### `POST /upload-ppt`
Upload a PowerPoint file to extract slide text.

**Input:** Multipart form with `file` field (.pptx)
**Response:**
```json
{
  "slideCount": 12,
  "content": "--- Slide 1 ---\nContent here..."
}
```

### `POST /generate-quiz`
Generate multiple-choice questions from extracted content.

**Input:**
```json
{
  "content": "slide text content",
  "difficulty": "medium",
  "questionCount": 10
}
```

**Response:**
```json
{
  "questions": [
    {
      "question": "What is...?",
      "options": ["Option A", "Option B", "Option C", "Option D"],
      "correctAnswer": 0,
      "explanation": "Explanation text..."
    }
  ]
}
```

## Usage Flow

1. Open `http://localhost:5173` in your browser
2. Upload a .pptx file via drag-drop or file picker
3. View extracted slide count and content preview
4. Select number of questions (5-30) and difficulty level
5. Click "Generate Quiz" - AI creates MCQs from your slides
6. Answer each question (submit before proceeding)
7. View your score, correct/wrong answers, and explanations
8. Retake the quiz or upload a new PowerPoint

## Environment Variables

| Variable          | Description        | Required |
|-------------------|--------------------|----------|
| OPENAI_API_KEY    | Your OpenAI API key| Yes      |