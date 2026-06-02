import React from 'react';
import { Button } from './ui/button';
import { questions } from '../questions';

const QuizStart = ({ onStart, onClose }) => {
  return (
    <div className="min-h-screen bg-[#F5D5D0] flex items-center justify-center p-5">
      <div className="bg-white rounded-2xl shadow-lg w-full max-w-md p-6">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <div className="w-8 h-8 bg-[#FED7AA] rounded-full flex items-center justify-center">
            <div className="w-4 h-4 bg-[#FB923C] rounded-sm"></div>
          </div>
          <div className="text-sm text-gray-500 font-medium">Quiz App</div>
          <button 
            onClick={onClose}
            className="text-gray-500 text-sm hover:bg-gray-100 px-2 py-1 rounded transition-colors"
          >
            ❌ Close
          </button>
        </div>

        {/* Welcome Content */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-900 mb-3">Welcome to the Quiz!</h1>
          <p className="text-sm text-gray-600 mb-6">
            Test your knowledge with our interactive quiz. You'll have 30 seconds for each question.
          </p>
          
          {/* Quiz Info */}
          <div className="bg-gray-50 rounded-lg p-4 mb-6">
            <h3 className="font-medium text-gray-900 mb-2">Quiz Details:</h3>
            <ul className="text-sm text-gray-600 space-y-1">
              <li>• {questions.length} questions total</li>
              <li>• 30 seconds per question</li>
              <li>• Single choice answers</li>
              <li>• Review your results at the end</li>
            </ul>
          </div>
        </div>

        {/* Start Button */}
        <Button 
          onClick={onStart}
          className="w-full bg-[#EA580C] hover:bg-[#DC2626] text-white py-3"
        >
          Start Quiz
        </Button>
      </div>
    </div>
  );
};

export default QuizStart; 