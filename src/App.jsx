import React, { useState, useEffect } from 'react';

const Question = ({ question, options, onAnswer }) => {
  return (
    <div className="bg-white text-gray-800 rounded-3xl p-6 mt-16 w-full max-w-sm shadow-xl">
      <h2 className="text-lg font-bold text-center mb-6 text-gray-900 leading-tight">
        {question}
      </h2>
      <div className="space-y-3">
        {options.map((option, index) => (
          <button
            key={index}
            onClick={() => onAnswer(option)}
            className="w-full bg-gray-50 hover:bg-gray-100 border border-gray-200 text-gray-800 py-4 px-6 rounded-2xl transition-all duration-200 text-center font-medium hover:scale-105 active:scale-95 hover:shadow-md"
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
};

const QuizApp = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);

  const questions = [
    {
      question: "What was the first product launched by Apple?",
      options: ["iPhone", "iPad", "Apple I", "iPod"],
      correctAnswer: "Apple I"
    },
    {
      question: "Which planet is known as the Red Planet?",
      options: ["Venus", "Mars", "Jupiter", "Saturn"],
      correctAnswer: "Mars"
    },
    {
      question: "What is the largest ocean on Earth?",
      options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
      correctAnswer: "Pacific Ocean"
    },
    {
      question: "Who painted the Mona Lisa?",
      options: ["Vincent van Gogh", "Leonardo da Vinci", "Pablo Picasso", "Michelangelo"],
      correctAnswer: "Leonardo da Vinci"
    },
    {
      question: "What is the capital of Japan?",
      options: ["Seoul", "Beijing", "Tokyo", "Bangkok"],
      correctAnswer: "Tokyo"
    },
    {
      question: "Which programming language is known as the 'language of the web'?",
      options: ["Python", "Java", "JavaScript", "C++"],
      correctAnswer: "JavaScript"
    },
    {
      question: "What does 'HTML' stand for?",
      options: ["High Tech Modern Language", "HyperText Markup Language", "Home Tool Markup Language", "Hyperlink and Text Markup Language"],
      correctAnswer: "HyperText Markup Language"
    }
  ];



  const handleAnswer = (answer) => {
    const current = questions[currentQuestionIndex];
    const correct = answer === current.correctAnswer;
    
    setUserAnswers([...userAnswers, {
      question: current.question,
      selected: answer,
      correct: current.correctAnswer,
      isCorrect: correct
    }]);
    
    if (correct) {
      setScore(score + 1);
    }
    
    setCurrentQuestionIndex(currentQuestionIndex + 1);
  };

  const startGame = () => {
    setGameStarted(true);
  };

  const restartGame = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setShowResult(false);
    setGameStarted(false);
    setUserAnswers([]);
  };

  useEffect(() => {
    if (currentQuestionIndex >= questions.length && gameStarted) {
      setShowResult(true);
    }
  }, [currentQuestionIndex, gameStarted, questions.length]);

  if (!gameStarted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-purple-700 text-white">
        <h1 className="text-5xl font-extrabold mb-6 tracking-wide">TRIVIA WARS</h1>
        <button
          onClick={startGame}
          className="bg-white text-purple-700 py-3 px-10 rounded-full font-bold text-lg shadow-md hover:scale-105 active:scale-95 transition-transform"
        >
          Start Playing
        </button>
      </div>
    );
  }

  if (showResult) {
    const percentage = Math.round((score / questions.length) * 100);

    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-purple-700 text-white p-6">
        <div className="bg-white text-gray-800 rounded-xl p-6 shadow-md text-center max-w-md w-full">
          <h2 className="text-3xl font-bold mb-4">Quiz Complete!</h2>
          <div className="text-4xl font-extrabold text-purple-600 mb-2">{percentage}%</div>
          <p className="mb-6 text-gray-700">
            You scored {score} out of {questions.length}
          </p>

          <div className="mb-4 text-left">
            <h3 className="font-semibold mb-3 text-center">Your Answers</h3>
            {userAnswers.map((answer, index) => (
              <div key={index} className="mb-2 p-2 bg-gray-100 rounded">
                <p className="text-sm font-medium">Q{index + 1}: {answer.question}</p>
                <p className={`text-sm ${answer.isCorrect ? 'text-green-600' : 'text-red-600'}`}>
                  Your answer: {answer.selected} {answer.isCorrect ? "✓" : "✗"}
                </p>
                {!answer.isCorrect && (
                  <p className="text-sm text-green-600">Correct: {answer.correct}</p>
                )}
              </div>
            ))}
          </div>

          <button
            onClick={restartGame}
            className="bg-purple-600 text-white py-3 px-6 rounded-full font-bold hover:bg-purple-700 transition-colors"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!questions[currentQuestionIndex]) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-purple-700 text-white">
        Loading...
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center bg-purple-700 text-white p-6">
      <div className="bg-white text-gray-800 rounded-lg p-4 text-center w-full max-w-sm mb-4">
        <p className="text-sm">
          Question {currentQuestionIndex + 1} of {questions.length}
        </p>
        <p className="text-lg font-bold text-purple-600">Score: {score}</p>
      </div>

      <Question
        question={questions[currentQuestionIndex].question}
        options={questions[currentQuestionIndex].options}
        onAnswer={handleAnswer}
      />
    </div>
  );
};

export default QuizApp;
