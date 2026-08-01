"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import confetti from "canvas-confetti";
import { FaCheckCircle, FaTimesCircle, FaRedo } from "react-icons/fa";
import { quizData } from "@/data/quiz";
import { SectionTitle } from "@/components/ui/SectionTitle";
import { Container } from "@/components/ui/Container";
import { GlassCard } from "@/components/ui/GlassCard";
import { Button } from "@/components/ui/Button";

export function QuizSection() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [isAnswered, setIsAnswered] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const currentQ = quizData[currentIndex];

  const handleSelectOption = (index: number) => {
    if (isAnswered) return;

    setSelectedOption(index);
    setIsAnswered(true);

    if (index === currentQ.correctAnswer) {
      setScore((prev) => prev + 1);
      confetti({ particleCount: 80, spread: 60, origin: { y: 0.6 } });
    }
  };

  const handleNextQuestion = () => {
    if (currentIndex + 1 < quizData.length) {
      setCurrentIndex((prev) => prev + 1);
      setSelectedOption(null);
      setIsAnswered(false);
    } else {
      setIsFinished(true);
      confetti({ particleCount: 150, spread: 100, origin: { y: 0.5 } });
    }
  };

  const resetQuiz = () => {
    setCurrentIndex(0);
    setSelectedOption(null);
    setScore(0);
    setIsAnswered(false);
    setIsFinished(false);
  };

  return (
    <section id="quiz" className="relative py-20 sm:py-28 overflow-hidden select-none">
      <Container size="md">
        <SectionTitle
          tagline="Couples Memory Challenge"
          title="Interactive Relationship Quiz"
          subtitle="Test how well you remember our favorite shared moments!"
        />

        <div className="max-w-xl mx-auto">
          {!isFinished ? (
            <GlassCard className="p-6 sm:p-8">
              {/* Question Header */}
              <div className="flex items-center justify-between text-xs font-semibold text-[#FF4D8D] mb-4">
                <span>Question {currentIndex + 1} of {quizData.length}</span>
                <span>Score: {score}</span>
              </div>

              <h3 className="font-serif text-xl sm:text-2xl font-bold text-white mb-6">
                {currentQ.question}
              </h3>

              {/* Options */}
              <div className="space-y-3">
                {currentQ.options.map((opt, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrect = idx === currentQ.correctAnswer;

                  let styleClass = "border-white/10 hover:border-[#FF4D8D]/40 bg-white/5";
                  if (isAnswered) {
                    if (isCorrect) {
                      styleClass = "border-emerald-500 bg-emerald-500/20 text-emerald-300";
                    } else if (isSelected) {
                      styleClass = "border-rose-500 bg-rose-500/20 text-rose-300";
                    }
                  }

                  return (
                    <button
                      key={opt}
                      onClick={() => handleSelectOption(idx)}
                      disabled={isAnswered}
                      className={`w-full text-left p-4 rounded-xl border text-sm font-medium transition-all flex items-center justify-between ${styleClass}`}
                    >
                      <span>{opt}</span>
                      {isAnswered && isCorrect && <FaCheckCircle className="text-emerald-400" />}
                      {isAnswered && isSelected && !isCorrect && <FaTimesCircle className="text-rose-400" />}
                    </button>
                  );
                })}
              </div>

              {/* Explanation & Next */}
              {isAnswered && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mt-6 pt-4 border-t border-white/10"
                >
                  <p className="text-xs sm:text-sm text-[#FFD6E7]/80 italic mb-4">
                    💡 {currentQ.explanation}
                  </p>
                  <Button
                    onClick={handleNextQuestion}
                    variant="romantic"
                    size="md"
                    className="w-full"
                  >
                    {currentIndex + 1 === quizData.length ? "See Final Score 🏆" : "Next Question →"}
                  </Button>
                </motion.div>
              )}
            </GlassCard>
          ) : (
            /* Final Score Display */
            <GlassCard className="p-8 text-center">
              <span className="text-4xl mb-4 block">🎉</span>
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mb-2">
                Quiz Complete!
              </h3>
              <p className="text-lg text-[#FF4D8D] font-semibold mb-6">
                You scored {score} out of {quizData.length}!
              </p>
              <p className="text-sm text-[#FFD6E7]/80 mb-8 font-sans">
                {score === quizData.length
                  ? "Perfect Score! You know our love story by heart ❤️"
                  : "You did wonderfully! Every memory with you is precious."}
              </p>
              <Button onClick={resetQuiz} variant="secondary" icon={<FaRedo />}>
                Retake Quiz
              </Button>
            </GlassCard>
          )}
        </div>
      </Container>
    </section>
  );
}
