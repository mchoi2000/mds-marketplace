import React, { useState, useEffect, useRef } from 'react';
import { Heart, Trophy, Star, ChevronUp, ChevronDown } from 'lucide-react';

// 의학용어 데이터 (별도 파일로 분리 가능)
const MEDICAL_TERMS = [
  { english: 'Cardiology', korean: '심장학' },
  { english: 'Neurology', korean: '신경학' },
  { english: 'Dermatology', korean: '피부과학' },
  { english: 'Orthopedics', korean: '정형외과' },
  { english: 'Pediatrics', korean: '소아과' },
  { english: 'Psychiatry', korean: '정신의학' },
  { english: 'Radiology', korean: '방사선과' },
  { english: 'Anesthesia', korean: '마취' },
  { english: 'Diabetes', korean: '당뇨병' },
  { english: 'Hypertension', korean: '고혈압' },
  { english: 'Pneumonia', korean: '폐렴' },
  { english: 'Arthritis', korean: '관절염' },
  { english: 'Fracture', korean: '골절' },
  { english: 'Inflammation', korean: '염증' },
  { english: 'Diagnosis', korean: '진단' },
  { english: 'Symptom', korean: '증상' },
  { english: 'Treatment', korean: '치료' },
  { english: 'Surgery', korean: '수술' },
  { english: 'Prescription', korean: '처방전' },
  { english: 'Vaccine', korean: '백신' }
];

const MedicalTermGame = () => {
  const [score, setScore] = useState(0);
  const [currentTerm, setCurrentTerm] = useState(null);
  const [options, setOptions] = useState([]);
  const [termPosition, setTermPosition] = useState(0);
  const [isGameActive, setIsGameActive] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [showFeedback, setShowFeedback] = useState(false);
  const [gameSpeed, setGameSpeed] = useState(50); // 50ms가 기본 (보통 속도)
  const gameIntervalRef = useRef(null);

  // 속도 증가 (더 빠르게)
  const increaseSpeed = () => {
    setGameSpeed(prev => Math.max(20, prev - 10)); // 최소 20ms
  };

  // 속도 감소 (더 느리게)
  const decreaseSpeed = () => {
    setGameSpeed(prev => Math.min(100, prev + 10)); // 최대 100ms
  };

  // 랜덤 옵션 생성 (정답 1개 + 오답 3개)
  const generateOptions = (correctTerm) => {
    const wrongOptions = MEDICAL_TERMS
      .filter(term => term.english !== correctTerm.english)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    
    const allOptions = [...wrongOptions, correctTerm]
      .sort(() => Math.random() - 0.5);
    
    return allOptions;
  };

  // 새로운 단어 생성
  const generateNewTerm = () => {
    const randomTerm = MEDICAL_TERMS[Math.floor(Math.random() * MEDICAL_TERMS.length)];
    setCurrentTerm(randomTerm);
    setOptions(generateOptions(randomTerm));
    setTermPosition(0);
    setSelectedAnswer(null);
    setShowFeedback(false);
  };

  // 게임 시작
  const startGame = () => {
    setScore(0);
    setIsGameActive(true);
    generateNewTerm();
  };

  // 답변 선택
  const handleAnswerSelect = (selectedOption) => {
    if (showFeedback) return;

    setSelectedAnswer(selectedOption);
    setShowFeedback(true);

    if (selectedOption.english === currentTerm.english) {
      setScore(prev => prev + 10);
      
      setTimeout(() => {
        generateNewTerm();
      }, 1000);
    } else {
      // 틀렸을 때 정답 하이라이트만 표시하고 계속 진행
      setTimeout(() => {
        generateNewTerm();
      }, 1500);
    }
  };

  // 단어 낙하 애니메이션
  useEffect(() => {
    if (!isGameActive || !currentTerm) return;

    gameIntervalRef.current = setInterval(() => {
      setTermPosition(prev => {
        if (prev >= 100) {
          // 바닥에 도달하면 새 단어 생성
          generateNewTerm();
          return 0;
        }
        return prev + 2;
      });
    }, gameSpeed);

    return () => {
      if (gameIntervalRef.current) {
        clearInterval(gameIntervalRef.current);
      }
    };
  }, [isGameActive, currentTerm, gameSpeed]);

  // 시작 화면
  if (!isGameActive) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center p-4">
        <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-md w-full text-center">
          <div className="mb-6">
            <Heart className="w-16 h-16 text-red-500 mx-auto mb-4" />
            <h1 className="text-3xl font-bold text-gray-800 mb-2">
              의학용어 학습 게임
            </h1>
            <p className="text-gray-600">
              떨어지는 영어 단어의 뜻을 맞춰보세요!
            </p>
          </div>
          
          <div className="bg-blue-50 rounded-xl p-6 mb-6">
            <h2 className="font-bold text-lg mb-3 text-blue-900">게임 방법</h2>
            <ul className="text-left text-sm text-gray-700 space-y-2">
              <li>• 영어 의학용어가 위에서 아래로 떨어집니다</li>
              <li>• 아래 보기 중 올바른 한글 뜻을 선택하세요</li>
              <li>• 정답 시 +10점, 오답은 감점 없음</li>
              <li>• 틀려도 정답이 표시되어 학습할 수 있어요</li>
            </ul>
          </div>

          <button
            onClick={startGame}
            className="w-full bg-gradient-to-r from-blue-500 to-purple-600 text-white py-4 rounded-xl font-bold text-lg hover:shadow-lg transform hover:scale-105 transition"
          >
            게임 시작하기
          </button>
        </div>
      </div>
    );
  }

  // 게임 화면
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 p-4">
      <div className="max-w-2xl mx-auto">
        {/* 점수판 */}
        <div className="bg-white rounded-2xl shadow-lg p-4 mb-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Trophy className="w-6 h-6 text-yellow-500" />
              <span className="font-bold text-xl text-gray-800">점수: {score}</span>
            </div>
            <button
              onClick={() => setIsGameActive(false)}
              className="px-4 py-2 bg-gray-200 rounded-lg text-sm font-semibold hover:bg-gray-300 transition"
            >
              게임 종료
            </button>
          </div>
        </div>

        {/* 게임 영역 */}
        <div className="bg-white rounded-2xl shadow-2xl overflow-hidden relative" style={{ height: '500px' }}>
          {/* 떨어지는 단어 */}
          {currentTerm && (
            <div
              className="absolute left-1/2 transform -translate-x-1/2 transition-all"
              style={{
                top: `${termPosition}%`,
                transitionDuration: '50ms'
              }}
            >
              <div className="bg-gradient-to-r from-blue-500 to-purple-600 text-white px-8 py-4 rounded-xl shadow-lg">
                <span className="text-2xl font-bold">{currentTerm.english}</span>
              </div>
            </div>
          )}

          {/* 속도 조절 버튼 - 오른쪽 아래 */}
          <div className="absolute right-4 bottom-24 flex flex-col gap-2">
            <button
              onClick={increaseSpeed}
              className="bg-white border-2 border-blue-500 text-blue-500 p-3 rounded-full shadow-lg hover:bg-blue-50 transition transform hover:scale-110"
              title="속도 증가"
            >
              <ChevronUp className="w-6 h-6" />
            </button>
            <div className="bg-white border-2 border-gray-300 px-3 py-2 rounded-full shadow-lg text-center">
              <span className="text-xs font-bold text-gray-700">
                {gameSpeed <= 30 ? '매우빠름' : gameSpeed <= 50 ? '빠름' : gameSpeed <= 70 ? '보통' : '느림'}
              </span>
            </div>
            <button
              onClick={decreaseSpeed}
              className="bg-white border-2 border-blue-500 text-blue-500 p-3 rounded-full shadow-lg hover:bg-blue-50 transition transform hover:scale-110"
              title="속도 감소"
            >
              <ChevronDown className="w-6 h-6" />
            </button>
          </div>

          {/* 답변 옵션 */}
          <div className="absolute bottom-0 w-full bg-gradient-to-t from-gray-50 to-transparent p-4">
            <div className="grid grid-cols-4 gap-2">
              {options.map((option, index) => {
                const isCorrect = option.english === currentTerm.english;
                const isSelected = selectedAnswer?.english === option.english;
                
                let buttonClass = "p-4 rounded-xl font-bold text-base transition transform hover:scale-105 ";
                
                if (showFeedback) {
                  if (isCorrect) {
                    buttonClass += "bg-green-500 text-white shadow-lg";
                  } else if (isSelected) {
                    buttonClass += "bg-red-500 text-white";
                  } else {
                    buttonClass += "bg-gray-200 text-gray-400";
                  }
                } else {
                  buttonClass += "bg-white border-2 border-gray-200 text-gray-800 hover:border-blue-500 hover:shadow-md";
                }

                return (
                  <button
                    key={index}
                    onClick={() => handleAnswerSelect(option)}
                    className={buttonClass}
                    disabled={showFeedback}
                  >
                    {option.korean}
                    {showFeedback && isCorrect && (
                      <Star className="w-4 h-4 inline ml-1 animate-pulse" />
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* 피드백 메시지 */}
        {showFeedback && (
          <div className={`mt-4 p-4 rounded-xl text-center font-bold ${
            selectedAnswer.english === currentTerm.english
              ? 'bg-green-100 text-green-800'
              : 'bg-yellow-100 text-yellow-800'
          }`}>
            {selectedAnswer.english === currentTerm.english
              ? '정답입니다! 🎉'
              : `정답은 "${currentTerm.korean}" 입니다 📚`}
          </div>
        )}
      </div>
    </div>
  );
};

export default MedicalTermGame;