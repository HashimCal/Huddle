import React, { useState } from "react";
import Header from "./components/Header.jsx";
import MessageInput from "./components/MessageInput.jsx";
import ResultCard from "./components/ResultCard.jsx";
import ExampleMessages from "./components/ExampleMessages.jsx";
import Footer from "./components/Footer.jsx";
import { analyzeMessage } from "./lib/spamScorer.js";

const App = () => {
  const [message, setMessage] = useState("");
  const [analysis, setAnalysis] = useState(null);
  const [hasAnalyzed, setHasAnalyzed] = useState(false);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAnalyze = () => {
    if (!message.trim()) return;
    setIsAnalyzing(true);

    // Currently synchronous rule-based analysis.
    // This could become async if you later call Hugging Face or another API.
    const result = analyzeMessage(message);
    setAnalysis(result);
    setHasAnalyzed(true);
    setIsAnalyzing(false);
  };

  const handleUseExample = (exampleText, autoAnalyze = true) => {
    setMessage(exampleText);
    setHasAnalyzed(false);
    if (autoAnalyze) {
      // Allow React to update state first
      setTimeout(() => {
        setMessage(exampleText);
        const result = analyzeMessage(exampleText);
        setAnalysis(result);
        setHasAnalyzed(true);
      }, 0);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-950 via-slate-950 to-slate-900 text-slate-50">
      <Header />
      <main className="mx-auto flex max-w-5xl flex-col gap-6 px-4 pb-16 pt-4 sm:px-6 lg:px-8">
        <section className="grid gap-6 lg:grid-cols-[minmax(0,2fr),minmax(0,1.1fr)]">
          <MessageInput
            value={message}
            onChange={setMessage}
            onAnalyze={handleAnalyze}
            isAnalyzing={isAnalyzing}
          />
          <ResultCard
            analysis={analysis}
            hasAnalyzed={hasAnalyzed}
            originalMessage={message}
          />
        </section>

        <section className="mt-4">
          <ExampleMessages onUseExample={handleUseExample} />
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default App;
