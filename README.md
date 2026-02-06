# ExamPro AI 🎓

**Dominate Your Exams with AI Intelligence**

ExamPro AI is a comprehensive study companion powered by Google's Gemini AI. It transforms your study materials—notes, textbooks, and lecture images—into concise summaries and interactive quizzes, helping you master any subject efficiently.

---

## 🌟 Features

-   **Instant Summaries**: Upload text or images to get structured summaries with:
    -   Key Concepts
    -   Detailed Explanations
    -   Conclusions
-   **AI-Powered Quizzes**: Generate custom quizzes (MCQs and Short Answer) based on your content.
-   **Smart Grading**: Get instant feedback and explanations for your answers.
-   **Performance Analytics**: Track your progress with detailed result visualizations.
-   **History Tracking**: improved Save and revisit past study sessions.
-   **Responsive Design**: Optimized for both desktop and mobile learning.

## 🛠️ Tech Stack

-   **Frontend**: React 19, TypeScript, Vite
-   **Styling**: Tailwind CSS
-   **AI Integration**: Google GenAI SDK (Gemini Flash Model)
-   **Icons**: Lucide React
-   **Charts**: Recharts

## 📂 Project Structure

```
AI_Summarizer/
├── components/          # UI Components
│   ├── AnalyticsSection.tsx
│   ├── FileUpload.tsx
│   ├── HistoryView.tsx
│   ├── QuizSection.tsx
│   └── SummarySection.tsx
├── services/           # Service Integrations
│   └── geminiService.ts # Google Gemini AI interaction logic
├── App.tsx             # Main Application Component
├── types.ts            # TypeScript Definitions
├── index.html          # Entry HTML
└── package.json        # Dependencies and Scripts
```

## 🚀 Getting Started

Follow these steps to set up the project locally.

### Prerequisites

-   Node.js (v18 or higher)
-   npm (Node Package Manager)
-   A Google Gemini API Key

### Installation

1.  **Clone the repository**:
    ```bash
    git clone https://github.com/your-username/exampro-ai-summarizer.git
    cd exampro-ai-summarizer
    ```

2.  **Install dependencies**:
    ```bash
    npm install
    ```

3.  **Environment Setup**:
    -   Create a `.env` file in the root directory.
    -   Add your Google Gemini API Key:
        ```env
        # Note: Ensure your bundler is configured to expose this or update geminiService.ts
        API_KEY=your_gemini_api_key_here
        ```

4.  **Run the development server**:
    ```bash
    npm run dev
    ```

5.  Open [http://localhost:5173](http://localhost:5173) in your browser.

## 📖 Usage

1.  **Upload Content**: Paste text or upload an image of your study material.
2.  **Generate**: Click "Process" to let the AI analyze the content.
3.  **Study**: Review the generated summary to grasp key concepts.
4.  **Test**: Switch to the Quiz tab to take a generated test.
5.  **Review**: Check your results and analytics to identify weak areas.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1.  Fork the project
2.  Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3.  Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4.  Push to the Branch (`git push origin feature/AmazingFeature`)
5.  Open a Pull Request

## 📄 License

This project is licensed under the MIT License.

> **Designed and Developed by Sanjeev**
