import React, { useState, useEffect } from 'react';
import { Button } from './ui/button';
import { questions } from '../questions';
import QuizStart from './QuizStart';

const Quiz = () => {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [timeLeft, setTimeLeft] = useState(30);
  const [isQuizFinished, setIsQuizFinished] = useState(false);
  const [showResults, setShowResults] = useState(false);
  const [timerActive, setTimerActive] = useState(false);
  const [quizStarted, setQuizStarted] = useState(false);
  const [showCloseConfirm, setShowCloseConfirm] = useState(false);

  // Timer effect
  useEffect(() => {
    if (!timerActive || isQuizFinished || !quizStarted) return;

    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          // Auto-submit current question when time runs out
          handleNextQuestion();
          return 30;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [currentQuestion, timerActive, isQuizFinished, quizStarted]);

  // Reset timer when question changes
  useEffect(() => {
    if (quizStarted) {
      setTimeLeft(30);
    }
  }, [currentQuestion, quizStarted]);

  const handleStartQuiz = () => {
    setQuizStarted(true);
    setTimerActive(true);
  };

  const handleCloseQuiz = () => {
    if (quizStarted && Object.keys(selectedAnswers).length > 0) {
      setShowCloseConfirm(true);
    } else {
      handleConfirmClose();
    }
  };

  const handleConfirmClose = () => {
    // Try to close the window, if that fails, redirect back to start page
    try {
      window.close();
      // Fallback: redirect back to start page if window.close() doesn't work
      setTimeout(() => {
        window.location.reload();
      }, 100);
    } catch (error) {
      window.location.reload();
    }
  };

  const handleCancelClose = () => {
    setShowCloseConfirm(false);
  };

  const handleOptionSelect = (option) => {
    setSelectedAnswers(prev => ({
      ...prev,
      [currentQuestion]: option
    }));
  };

  const handleNextQuestion = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(prev => prev + 1);
    } else {
      setIsQuizFinished(true);
      setTimerActive(false);
    }
  };

  const handlePreviousQuestion = () => {
    if (currentQuestion > 0) {
      setCurrentQuestion(prev => prev - 1);
    }
  };

  const handleFinishQuiz = () => {
    setShowResults(true);
    setTimerActive(false);
  };

  const calculateScore = () => {
    let correct = 0;
    Object.keys(selectedAnswers).forEach(questionIndex => {
      if (selectedAnswers[questionIndex] === questions[questionIndex].answer) {
        correct++;
      }
    });
    return { correct, total: questions.length };
  };

  const formatTime = (seconds) => {
    return `${seconds}s`;
  };

  const getProgressPercentage = () => {
    return Math.round(((currentQuestion + 1) / questions.length) * 100);
  };

  const getAnsweredQuestionsCount = () => {
    return Object.keys(selectedAnswers).length;
  };

  const getProgressColor = () => {
    const percentage = getProgressPercentage();
    if (percentage >= 80) return 'bg-green-500';
    if (percentage >= 60) return 'bg-blue-500';
    if (percentage >= 40) return 'bg-yellow-500';
    return 'bg-orange-500';
  };

  // Show start screen if quiz hasn't started
  if (!quizStarted) {
    return <QuizStart onStart={handleStartQuiz} onClose={handleCloseQuiz} />;
  }

  if (showResults) {
    const { correct, total } = calculateScore();
    const percentage = Math.round((correct / total) * 100);

    return (
      <div className="min-h-screen bg-[#F5D5D0] flex items-center justify-center p-5">
        <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-8">
            <div className="w-8 h-8 bg-[#FED7AA] rounded-full flex items-center justify-center">
              <div className="w-4 h-4 bg-[#FB923C] rounded-sm"></div>
            </div>
            <div className="text-sm text-gray-500 font-medium">Quiz Complete</div>
            <button 
              onClick={handleCloseQuiz}
              className="text-gray-500 text-sm hover:bg-gray-100 px-2 py-1 rounded transition-colors"
            >
              ✕ Close
            </button>
          </div>

          {/* Results Content */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-gray-900 mb-3">Quiz Results</h1>
            <div className="text-6xl font-bold text-[#FB923C] mb-4">{percentage}%</div>
            <p className="text-sm text-gray-600">
              You got {correct} out of {total} questions correct
            </p>
          </div>

          {/* Question Review */}
          <div className="space-y-4 mb-8 max-h-64 overflow-y-auto">
            {questions.map((question, index) => {
              const userAnswer = selectedAnswers[index];
              const isCorrect = userAnswer === question.answer;
              
              return (
                <div key={index} className="border rounded-lg p-4">
                  <h3 className="font-medium text-gray-900 mb-2">
                    Question {index + 1}: {question.question}
                  </h3>
                  <div className="space-y-2">
                    <div className={`p-2 rounded ${isCorrect ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'}`}>
                      Your answer: {userAnswer || 'Not answered'}
                    </div>
                    {!isCorrect && (
                      <div className="p-2 rounded bg-green-100 text-green-800">
                        Correct answer: {question.answer}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Restart Button */}
          <Button 
            onClick={() => window.location.reload()} 
            className="w-full bg-[#EA580C] hover:bg-[#DC2626] text-white"
          >
            Restart Quiz
          </Button>
        </div>
      </div>
    );
  }

  const currentQ = questions[currentQuestion];
  const isLastQuestion = currentQuestion === questions.length - 1;

  return (
    <div className="min-h-screen bg-[#F5D5D0] flex items-center justify-center p-5">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="w-8 h-8 bg-[#FED7AA] rounded-full flex items-center justify-center">
            <div className="w-4 h-4 bg-[#FB923C] rounded-sm"></div>
          </div>
          <div className="text-sm text-gray-500 font-medium">
            {currentQuestion + 1} of {questions.length}
          </div>
          <button 
            onClick={handleCloseQuiz}
            className="text-gray-500 text-sm hover:bg-gray-100 px-2 py-1 rounded transition-colors"
          >
            ❌ Close
          </button>
        </div>

        {/* Timer */}
        <div className="text-lg text-[#FB923C] font-bold mb-5 text-center">
          {formatTime(timeLeft)}
        </div>

        {/* Question Content */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-3">
            {currentQ.question}
          </h1>
          <p className="text-sm text-gray-600">
            Select the correct answer from the options below
          </p>
        </div>

        {/* Options */}
        <div className="space-y-3 mb-8">
          {currentQ.options.map((option, index) => (
            <div key={index} className="option">
              <input
                type="radio"
                id={`option-${index}`}
                name="question"
                value={option}
                checked={selectedAnswers[currentQuestion] === option}
                onChange={() => handleOptionSelect(option)}
                className="hidden"
              />
              <label
                htmlFor={`option-${index}`}
                className={`flex items-center w-full p-4 border-2 rounded-xl cursor-pointer transition-all font-medium ${
                  selectedAnswers[currentQuestion] === option
                    ? 'border-[#FB923C] bg-[#FFF7ED]'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className={`w-5 h-5 border-2 rounded-full mr-3 relative transition-all ${
                  selectedAnswers[currentQuestion] === option
                    ? 'border-[#FB923C] bg-[#FB923C]'
                    : 'border-gray-300'
                }`}>
                  {selectedAnswers[currentQuestion] === option && (
                    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-2 h-2 bg-white rounded-full"></div>
                  )}
                </div>
                {option}
              </label>
            </div>
          ))}
        </div>

        {/* Navigation */}
        <div className="flex items-center justify-between mb-6">
          <Button
            onClick={handlePreviousQuestion}
            disabled={currentQuestion === 0}
            variant="ghost"
            className="text-gray-500 hover:bg-gray-100"
          >
            ← Previous
          </Button>
          <div className="flex gap-3">
            {isLastQuestion ? (
              <Button
                onClick={handleFinishQuiz}
                className="bg-[#EA580C] hover:bg-[#DC2626] text-white"
              >
                Finish Quiz
              </Button>
            ) : (
              <Button
                onClick={handleNextQuestion}
                className="bg-[#EA580C] hover:bg-[#DC2626] text-white"
              >
                Next
              </Button>
            )}
            <Button
              variant="ghost"
              onClick={handleNextQuestion}
              className="text-gray-500 hover:bg-gray-100"
            >
              Skip
            </Button>
          </div>
        </div>

        {/* Enhanced Progress Section */}
        <div className="bg-gray-50 rounded-xl p-4 mb-4">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-[#FB923C] rounded-full animate-pulse"></div>
              <span className="text-sm font-medium text-gray-700">Quiz Progress</span>
            </div>
            <span className="text-sm font-bold text-[#FB923C]">{getProgressPercentage()}%</span>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2 mb-3">
            <div 
              className={`h-2 rounded-full transition-all duration-500 ease-out ${getProgressColor()}`}
              style={{ width: `${getProgressPercentage()}%` }}
            ></div>
          </div>
          
          {/* Progress Stats */}
          <div className="flex items-center justify-between text-xs">
            <div className="flex items-center gap-4">
              <span className="text-gray-600">
                <span className="font-semibold text-[#FB923C]">{getAnsweredQuestionsCount()}</span>/{questions.length} answered
              </span>
              <span className="text-gray-600">
                Question <span className="font-semibold text-[#FB923C]">{currentQuestion + 1}</span> of {questions.length}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Enhanced Close Confirmation Modal */}
      {showCloseConfirm && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl p-6 max-w-sm w-full shadow-2xl">
            <div className="text-center mb-4">
              <div className="w-12 h-12 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-3">
                <svg className="w-6 h-6 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.964-.833-2.732 0L3.732 16.5c-.77.833.192 2.5 1.732 2.5z" />
                </svg>
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">Close Quiz?</h3>
              <p className="text-gray-600 text-sm">
                You've answered {getAnsweredQuestionsCount()} out of {questions.length} questions. 
                Are you sure you want to close the quiz? Your progress will be lost.
              </p>
            </div>
            
            <div className="flex gap-3">
              <Button
                onClick={handleConfirmClose}
                className="flex-1 bg-red-600 hover:bg-red-700 text-white font-medium"
              >
                <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
                Close Quiz
              </Button>
              <Button
                onClick={handleCancelClose}
                variant="outline"
                className="flex-1 font-medium"
              >
                Continue Quiz
              </Button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Quiz; 