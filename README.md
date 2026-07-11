# 🔮 AlgoVision

**AlgoVision** is a premium, interactive, and AI-powered educational web application designed to help users learn, analyze, and visualize algorithms with ease. Combining real-time visualizers, code execution analysis, quizzes, and generative AI features using the Gemini API, AlgoVision transforms abstract concepts into tangible experiences.

---

## ✨ Features

- **💡 Interactive Algorithm Visualizer**: Step-by-step interactive visualizer for fundamental algorithms like **Quick Sort**, **Merge Sort**, and **Binary Search**. Customize arrays/inputs, control execution speed, and trace code execution in real-time.
- **📊 Code Complexity Analyzer**: Input your own custom code in various programming languages and let Gemini analyze its time and space complexity, highlighting bottlenecks and providing optimized alternatives.
- **🤖 AI Coding Assistant**: A smart chatbot companion powered by Gemini to answer complex algorithmic questions, provide code explanations, and guide users through learning concepts.
- **🧠 Interactive Quiz Mode**: Test your knowledge of algorithms, data structures, and complexities with interactive dynamically updated quizzes. Check your history and track progress over time.
- **🎨 Creative Corner (Gemini Veo Video Generator)**: Generate and render educational videos about algorithms or tech topics using Google's generative video model, Veo.
- **💾 Export Options**: Export visualizations, analysis summaries, and quiz history to JSON, markdown, or text formats for offline reference.

---

## 🛠️ Technology Stack

- **Frontend Core**: React 19 (Hooks, Context, Dynamic Rendering), TypeScript for strict typing and robustness.
- **Styling & Theme**: Modern dark-themed UI built using TailwindCSS and Custom CSS, featuring clean layout structures, custom tooltips, glassmorphism, and micro-interactions.
- **AI Integrations**: Native `@google/genai` integration with Gemini 2.5/Flash and Veo for intelligent analysis, assistant responses, and educational video generation.
- **Build Tools**: Vite for lightning-fast bundling, build configuration, and hot module reloading.

---

## 📂 Project Architecture

```
algovision/
├── components/                # React UI Components
│   ├── AiAssistant.tsx        # Chat window with Gemini assistant
│   ├── Auth.tsx               # Simple user registration and mock authentication
│   ├── ComplexityAnalyzer.tsx # Code inputs & automated complexity breakdowns
│   ├── Dashboard.tsx          # Main workspace router and navbar
│   ├── Export.tsx             # Code export helper components
│   ├── Quiz.tsx               # Algorithmic quizzes & dashboard history
│   ├── VeoGenerator.tsx       # Creative corner utilizing Gemini Veo for video generation
│   └── Visualization.tsx      # Array visualizations & sorting/searching step controls
├── services/
│   └── geminiService.ts       # Central API wrapper for all Google Gemini API operations
├── utils/
│   └── helpers.ts             # Array generation and searching/sorting helpers
├── types.ts                   # Unified TypeScript declarations & interfaces
├── constants.ts               # Predefined quiz questions & configuration defaults
├── App.tsx                    # Main app state switcher (Auth / Dashboard)
├── index.tsx                  # React DOM mount point
├── index.html                 # CDN links and styling dependencies
└── vite.config.ts             # Vite bundler configurations
```

---

## 🚀 Quick Start & Installation

### Prerequisites
- [Node.js](https://nodejs.org/) (v18.0.0 or higher recommended)
- A Gemini API Key (obtainable from Google AI Studio)

### 1. Clone & Navigate
```bash
git clone https://github.com/Sagarspoojary/AlgoVision.git
cd AlgoVision
```

### 2. Install Dependencies
```bash
npm install
```

### 3. Setup Environment Variables
Create a file named `.env.local` in the root directory and add your API key:
```env
GEMINI_API_KEY=your_gemini_api_key_here
```

### 4. Run Development Server
```bash
npm run dev
```
Open your browser and navigate to the local address output by Vite (usually `http://localhost:5173`).

---

## 🤝 Contributing
Contributions are welcome! Please open an issue or submit a pull request with any improvements or ideas.

---

## 📄 License
This project is licensed under the MIT License.
