import React, { useState, useEffect, useCallback } from 'react';
import { Trophy, Clock, Star, RefreshCw, Play, Brain, Target, Award } from 'lucide-react';

const Question = ({ question, options, onAnswer, questionNumber, totalQuestions, timeLeft, streak }) => {
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswering, setIsAnswering] = useState(false);

  const handleAnswer = (option) => {
    if (isAnswering) return;
    
    setSelectedOption(option);
    setIsAnswering(true);
    
    setTimeout(() => {
      onAnswer(option);
      setSelectedOption(null);
      setIsAnswering(false);
    }, 800);
  };

  const progressPercentage = ((questionNumber - 1) / totalQuestions) * 100;
  const timePercentage = (timeLeft / 15) * 100;

  return (
    <div className="w-full max-w-2xl mx-auto">
      {/* Progress Bar */}
      <div className="mb-8">
        <div className="flex justify-between items-center mb-2">
          <span className="text-white/80 text-sm font-medium">
            Question {questionNumber} of {totalQuestions}
          </span>
          <div className="flex items-center gap-2 text-white/80">
            <Clock className="w-4 h-4" />
            <span className="text-sm font-mono">{timeLeft}s</span>
          </div>
        </div>
        <div className="w-full bg-white/20 rounded-full h-2 mb-2">
          <div 
            className="bg-gradient-to-r from-yellow-400 to-orange-400 h-2 rounded-full transition-all duration-500"
            style={{ width: `${progressPercentage}%` }}
          />
        </div>
        <div className="w-full bg-white/20 rounded-full h-1">
          <div 
            className={`h-1 rounded-full transition-all duration-1000 ${
              timeLeft > 10 ? 'bg-green-400' : timeLeft > 5 ? 'bg-yellow-400' : 'bg-red-400'
            }`}
            style={{ width: `${timePercentage}%` }}
          />
        </div>
      </div>

      {/* Streak Counter */}
      {streak > 0 && (
        <div className="flex items-center justify-center mb-4">
          <div className="bg-gradient-to-r from-orange-400 to-red-500 text-white px-4 py-2 rounded-full flex items-center gap-2 animate-pulse">
            <Star className="w-4 h-4 fill-current" />
            <span className="font-bold">{streak} Streak!</span>
            <Star className="w-4 h-4 fill-current" />
          </div>
        </div>
      )}

      {/* Question Card */}
      <div className="bg-white/95 backdrop-blur-sm rounded-3xl p-8 shadow-2xl border border-white/20">
        <h2 className="text-2xl font-bold text-center mb-8 text-gray-800 leading-relaxed">
          {question}
        </h2>
        
        <div className="grid gap-4">
          {options.map((option, index) => {
            const isSelected = selectedOption === option;
            const optionLetter = String.fromCharCode(65 + index);
            
            return (
              <button
                key={index}
                onClick={() => handleAnswer(option)}
                disabled={isAnswering}
                className={`
                  group relative overflow-hidden
                  bg-gradient-to-r from-gray-50 to-white
                  hover:from-blue-50 hover:to-indigo-50
                  border-2 border-gray-200 hover:border-blue-300
                  text-gray-800 py-4 px-6 rounded-2xl
                  transition-all duration-300
                  text-left font-medium
                  transform hover:scale-[1.02] active:scale-95
                  hover:shadow-lg
                  ${isSelected ? 'ring-4 ring-blue-400 border-blue-400 bg-blue-50' : ''}
                  ${isAnswering ? 'pointer-events-none' : ''}
                `}
              >
                <div className="flex items-center gap-4">
                  <div className="flex-shrink-0 w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                    {optionLetter}
                  </div>
                  <span className="flex-1">{option}</span>
                </div>
                
                {/* Hover effect overlay */}
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400/10 to-purple-400/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-2xl" />
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

const ScoreBoard = ({ score, totalQuestions, streak, bestStreak }) => (
  <div className="bg-white/90 backdrop-blur-sm rounded-2xl p-6 shadow-xl border border-white/20 w-full max-w-sm">
    <div className="grid grid-cols-2 gap-4 text-center">
      <div>
        <div className="flex items-center justify-center gap-2 mb-2">
          <Target className="w-5 h-5 text-blue-600" />
          <span className="text-sm font-medium text-gray-600">Score</span>
        </div>
        <div className="text-2xl font-bold text-blue-600">{score}</div>
        <div className="text-xs text-gray-500">/{totalQuestions}</div>
      </div>
      <div>
        <div className="flex items-center justify-center gap-2 mb-2">
          <Star className="w-5 h-5 text-orange-500" />
          <span className="text-sm font-medium text-gray-600">Streak</span>
        </div>
        <div className="text-2xl font-bold text-orange-500">{streak}</div>
        <div className="text-xs text-gray-500">Best: {bestStreak}</div>
      </div>
    </div>
  </div>
);

const QuizApp = () => {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [score, setScore] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [gameStarted, setGameStarted] = useState(false);
  const [userAnswers, setUserAnswers] = useState([]);
  const [timeLeft, setTimeLeft] = useState(15);
  const [gameStats, setGameStats] = useState({
    totalTime: 0,
    averageTime: 0,
    fastestAnswer: null,
    difficulty: 'Medium'
  });

  const questions = [
    {
      question: "What was the first product launched by Apple?",
      options: ["iPhone", "iPad", "Apple I", "iPod"],
      correctAnswer: "Apple I",
      difficulty: "Hard"
    },
    {
      question: "Which planet is known as the Red Planet?",
      options: ["Venus", "Mars", "Jupiter", "Saturn"],
      correctAnswer: "Mars",
      difficulty: "Easy"
    },
    {
      question: "What is the largest ocean on Earth?",
      options: ["Atlantic Ocean", "Indian Ocean", "Arctic Ocean", "Pacific Ocean"],
      correctAnswer: "Pacific Ocean",
      difficulty: "Medium"
    },
    {
      question: "Who painted the Mona Lisa?",
      options: ["Vincent van Gogh", "Leonardo da Vinci", "Pablo Picasso", "Michelangelo"],
      correctAnswer: "Leonardo da Vinci",
      difficulty: "Easy"
    },
    {
      question: "What is the capital of Japan?",
      options: ["Seoul", "Beijing", "Tokyo", "Bangkok"],
      correctAnswer: "Tokyo",
      difficulty: "Easy"
    },
    {
      question: "Which programming language is known as the 'language of the web'?",
      options: ["Python", "Java", "JavaScript", "C++"],
      correctAnswer: "JavaScript",
      difficulty: "Medium"
    },
    {
      question: "What does 'HTML' stand for?",
      options: ["High Tech Modern Language", "HyperText Markup Language", "Home Tool Markup Language", "Hyperlink and Text Markup Language"],
      correctAnswer: "HyperText Markup Language",
      difficulty: "Medium"
    },
    {
      question: "Which company developed the React JavaScript library?",
      options: ["Google", "Microsoft", "Facebook", "Apple"],
      correctAnswer: "Facebook",
      difficulty: "Medium"
    },
    {
      question: "What is the smallest unit of matter?",
      options: ["Molecule", "Atom", "Electron", "Proton"],
      correctAnswer: "Atom",
      difficulty: "Medium"
    },
    {
      question: "In which year did the Berlin Wall fall?",
      options: ["1987", "1989", "1991", "1993"],
      correctAnswer: "1989",
      difficulty: "Hard"
    }
  ];

  // Timer effect
  useEffect(() => {
    let timer;
    if (gameStarted && !showResult && timeLeft > 0) {
      timer = setTimeout(() => {
        setTimeLeft(timeLeft - 1);
      }, 1000);
    } else if (timeLeft === 0 && gameStarted && !showResult) {
      // Auto-submit on timeout
      handleAnswer(null, true);
    }
    
    return () => clearTimeout(timer);
  }, [timeLeft, gameStarted, showResult]);

  const handleAnswer = useCallback((answer, isTimeout = false) => {
    const startTime = 15;
    const timeTaken = startTime - timeLeft;
    const current = questions[currentQuestionIndex];
    const correct = answer === current.correctAnswer;
    
    // Update stats
    setGameStats(prev => ({
      ...prev,
      totalTime: prev.totalTime + timeTaken,
      fastestAnswer: prev.fastestAnswer === null || timeTaken < prev.fastestAnswer ? timeTaken : prev.fastestAnswer
    }));
    
    // Update streak
    let newStreak = streak;
    if (correct) {
      newStreak = streak + 1;
      setStreak(newStreak);
      if (newStreak > bestStreak) {
        setBestStreak(newStreak);
      }
    } else {
      setStreak(0);
    }
    
    setUserAnswers(prev => [...prev, {
      question: current.question,
      selected: answer,
      correct: current.correctAnswer,
      isCorrect: correct,
      timeTaken,
      isTimeout,
      difficulty: current.difficulty
    }]);
    
    if (correct) {
      setScore(score + 1);
    }
    
    // Move to next question
    setTimeout(() => {
      setCurrentQuestionIndex(currentQuestionIndex + 1);
      setTimeLeft(15);
    }, 100);
    
  }, [currentQuestionIndex, score, streak, bestStreak, timeLeft, questions]);

  const startGame = () => {
    setGameStarted(true);
    setTimeLeft(15);
  };

  const restartGame = () => {
    setCurrentQuestionIndex(0);
    setScore(0);
    setStreak(0);
    setShowResult(false);
    setGameStarted(false);
    setUserAnswers([]);
    setTimeLeft(15);
    setGameStats({
      totalTime: 0,
      averageTime: 0,
      fastestAnswer: null,
      difficulty: 'Medium'
    });
  };

  useEffect(() => {
    if (currentQuestionIndex >= questions.length && gameStarted) {
      const avgTime = gameStats.totalTime / questions.length;
      setGameStats(prev => ({ ...prev, averageTime: avgTime }));
      setShowResult(true);
    }
  }, [currentQuestionIndex, gameStarted, questions.length, gameStats.totalTime]);

  // Start screen
  if (!gameStarted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 text-white p-6">
        <div className="text-center mb-12">
          <div className="mb-6">
            <Brain className="w-24 h-24 mx-auto text-yellow-300 mb-4" />
          </div>
          <h1 className="text-6xl font-extrabold mb-4 bg-gradient-to-r from-yellow-300 to-orange-400 bg-clip-text text-transparent">
            TRIVIA WARS
          </h1>
          <p className="text-xl text-white/80 mb-8 max-w-md mx-auto">
            Test your knowledge across multiple topics. Can you achieve the perfect score?
          </p>
          
          <div className="grid grid-cols-3 gap-6 mb-8 text-center">
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <Trophy className="w-8 h-8 mx-auto mb-2 text-yellow-400" />
              <div className="text-2xl font-bold">{questions.length}</div>
              <div className="text-sm text-white/70">Questions</div>
            </div>
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <Clock className="w-8 h-8 mx-auto mb-2 text-blue-400" />
              <div className="text-2xl font-bold">15s</div>
              <div className="text-sm text-white/70">Per Question</div>
            </div>
            <div className="bg-white/10 rounded-xl p-4 backdrop-blur-sm">
              <Star className="w-8 h-8 mx-auto mb-2 text-purple-400" />
              <div className="text-2xl font-bold">∞</div>
              <div className="text-sm text-white/70">Streak Goal</div>
            </div>
          </div>
        </div>

        <button
          onClick={startGame}
          className="group bg-gradient-to-r from-yellow-400 to-orange-500 text-purple-800 py-4 px-12 rounded-full font-bold text-xl shadow-2xl hover:scale-105 active:scale-95 transition-all duration-300 flex items-center gap-3"
        >
          <Play className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
          Start Challenge
        </button>
      </div>
    );
  }

  // Results screen
  if (showResult) {
    const percentage = Math.round((score / questions.length) * 100);
    const avgTime = Math.round(gameStats.averageTime * 10) / 10;
    
    const getPerformanceLevel = () => {
      if (percentage >= 90) return { level: "Excellent!", color: "text-green-600", icon: Award };
      if (percentage >= 75) return { level: "Great!", color: "text-blue-600", icon: Trophy };
      if (percentage >= 60) return { level: "Good!", color: "text-yellow-600", icon: Star };
      return { level: "Keep Trying!", color: "text-orange-600", icon: Target };
    };
    
    const performance = getPerformanceLevel();
    const PerformanceIcon = performance.icon;

    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 text-white p-6">
        <div className="max-w-4xl mx-auto">
          {/* Header */}
          <div className="text-center mb-8">
            <PerformanceIcon className="w-16 h-16 mx-auto mb-4 text-yellow-300" />
            <h2 className="text-4xl font-bold mb-2">Quiz Complete!</h2>
            <p className="text-white/80">Here's how you performed</p>
          </div>

          {/* Score Overview */}
          <div className="grid md:grid-cols-4 gap-4 mb-8">
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-yellow-300 mb-2">{percentage}%</div>
              <div className="text-white/80">Overall Score</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-blue-300 mb-2">{score}/{questions.length}</div>
              <div className="text-white/80">Correct Answers</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-orange-300 mb-2">{bestStreak}</div>
              <div className="text-white/80">Best Streak</div>
            </div>
            <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 text-center">
              <div className="text-3xl font-bold text-green-300 mb-2">{avgTime}s</div>
              <div className="text-white/80">Avg. Time</div>
            </div>
          </div>

          {/* Detailed Results */}
          <div className="bg-white/10 backdrop-blur-sm rounded-xl p-6 mb-6">
            <h3 className="text-xl font-bold mb-4 text-center">Detailed Results</h3>
            <div className="max-h-96 overflow-y-auto space-y-3">
              {userAnswers.map((answer, index) => (
                <div key={index} className={`p-4 rounded-lg ${
                  answer.isCorrect ? 'bg-green-500/20 border border-green-400/30' : 'bg-red-500/20 border border-red-400/30'
                }`}>
                  <div className="flex items-start justify-between mb-2">
                    <span className="font-medium text-sm">Q{index + 1}: {answer.question}</span>
                    <div className="flex items-center gap-2 text-xs">
                      <span className={`px-2 py-1 rounded ${
                        answer.difficulty === 'Easy' ? 'bg-green-500/20 text-green-300' :
                        answer.difficulty === 'Medium' ? 'bg-yellow-500/20 text-yellow-300' :
                        'bg-red-500/20 text-red-300'
                      }`}>
                        {answer.difficulty}
                      </span>
                      <span className="text-white/60">{answer.timeTaken}s</span>
                    </div>
                  </div>
                  
                  <div className="text-sm">
                    <div className={`flex items-center gap-2 ${answer.isCorrect ? 'text-green-300' : 'text-red-300'}`}>
                      <span>Your answer: {answer.isTimeout ? 'Time out' : answer.selected}</span>
                      <span>{answer.isCorrect ? "✓" : "✗"}</span>
                    </div>
                    {!answer.isCorrect && (
                      <div className="text-green-300 mt-1">Correct: {answer.correct}</div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex gap-4 justify-center">
            <button
              onClick={restartGame}
              className="bg-gradient-to-r from-green-500 to-emerald-600 text-white py-3 px-8 rounded-full font-bold hover:scale-105 transition-all duration-300 flex items-center gap-2"
            >
              <RefreshCw className="w-5 h-5" />
              Try Again
            </button>
          </div>
        </div>
      </div>
    );
  }

  // Loading state
  if (!questions[currentQuestionIndex]) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 text-white">
        <div className="text-center">
          <RefreshCw className="w-12 h-12 animate-spin mx-auto mb-4" />
          <div className="text-xl">Loading...</div>
        </div>
      </div>
    );
  }

  // Quiz interface
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-indigo-700 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header with score */}
        <div className="flex justify-center mb-8">
          <ScoreBoard 
            score={score} 
            totalQuestions={questions.length} 
            streak={streak} 
            bestStreak={bestStreak}
          />
        </div>

        {/* Question */}
        <Question
          question={questions[currentQuestionIndex].question}
          options={questions[currentQuestionIndex].options}
          onAnswer={handleAnswer}
          questionNumber={currentQuestionIndex + 1}
          totalQuestions={questions.length}
          timeLeft={timeLeft}
          streak={streak}
        />
      </div>
    </div>
  );
};

export default QuizApp;