import React, { useState, useMemo } from "react";
import { Link } from "react-router-dom";
import { useSimulation } from "../../context/SimulationContext";
import { Navbar } from "../../components/Navbar/Navbar";
import { Award, RefreshCw, CheckCircle2, XCircle, AwardIcon, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

const QUESTIONS_POOL = [
  {
    question: "Which planet experiences the most extreme temperature fluctuations, ranging from scorching hot days to freezing cold nights?",
    options: ["Venus", "Mercury", "Mars", "Neptune"],
    answer: 1, // Mercury
    explanation: "Because Mercury lacks a thick atmosphere to trap heat, its temperature fluctuates from a boiling 430°C in the day to a freezing -180°C at night."
  },
  {
    question: "What causes Venus to be the hottest planet in the Solar System, even hotter than Mercury?",
    options: ["Its proximity to the Sun", "Volcanic friction", "A runaway greenhouse effect", "Geothermal radioactive core"],
    answer: 2, // A runaway greenhouse effect
    explanation: "Venus is covered by a dense carbon dioxide atmosphere and clouds of sulfuric acid, which trap heat in a runaway greenhouse effect, keeping temperatures around 462°C."
  },
  {
    question: "Olympus Mons, the largest volcano in the Solar System, is approximately 3 times taller than Mt. Everest. On which planet is it located?",
    options: ["Mars", "Venus", "Jupiter", "Mercury"],
    answer: 0, // Mars
    explanation: "Olympus Mons is a giant shield volcano located on Mars, rising about 22 km (13.6 miles) high. It is so wide it would cover the entire state of Arizona."
  },
  {
    question: "Which space mission released the Huygens probe, which successfully landed on the surface of Saturn's moon Titan in 2005?",
    options: ["Voyager 1", "Cassini-Huygens", "Pioneer 11", "New Horizons"],
    answer: 1, // Cassini-Huygens
    explanation: "The Cassini-Huygens joint mission launched Huygens, which descended through Titan's thick nitrogen atmosphere to capture the first surface photos of liquid methane rivers."
  },
  {
    question: "Which planet completes a full rotation on its axis the fastest, taking under 10 hours to complete a day?",
    options: ["Earth", "Saturn", "Jupiter", "Uranus"],
    answer: 2, // Jupiter
    explanation: "Despite being the largest planet, Jupiter rotates at a dizzying speed, completing one rotation in just 9.9 hours. This rapid spin causes it to bulge at the equator."
  },
  {
    question: "What is unique about Uranus's axial rotation tilt compared to the other planets?",
    options: [
      "It spins completely backward",
      "It is tilted at 98 degrees, rotating on its side",
      "Its axis changes tilt every year",
      "It does not rotate at all"
    ],
    answer: 1, // It is tilted at 98 degrees, rotating on its side
    explanation: "Uranus's axial tilt is 98 degrees, meaning it basically rolls on its side as it orbits the Sun, likely due to a collision with an Earth-sized object long ago."
  },
  {
    question: "Neptune is unique because it was the first planet discovered by which method?",
    options: [
      "Direct telescope sighting by amateurs",
      "Analyzing satellite infrared scans",
      "Mathematical calculations predicting gravity perturbations in Uranus's orbit",
      "A deep space rover probe collision"
    ],
    answer: 2, // Mathematical calculations
    explanation: "Neptune is the only planet discovered mathematically first. Alexis Bouvard noticed Uranus had orbital anomalies, and Urbain Le Verrier calculated Neptune's coordinates before it was seen."
  },
  {
    question: "What percentage of the entire mass of our Solar System is contained inside the Sun?",
    options: ["99.86%", "90.50%", "75.25%", "95.00%"],
    answer: 0, // 99.86%
    explanation: "The Sun is incredibly massive, accounting for 99.86% of the entire solar system's mass. The remaining 0.14% is mostly Jupiter."
  },
  {
    question: "Which moon of Jupiter is famous for its extreme volcanic activity, shooting sulfur plumes dozens of kilometers into space?",
    options: ["Europa", "Callisto", "Io", "Ganymede"],
    answer: 2, // Io
    explanation: "Io is caught in a gravitational tug-of-war between Jupiter and the outer Galilean moons. This tidal squeezing heats its core, creating hundreds of active volcanoes."
  },
  {
    question: "Which ice-covered moon of Saturn erupts giant geysers of water vapor from hydrothermal vents in its south pole?",
    options: ["Titan", "Enceladus", "Mimas", "Rhea"],
    answer: 1, // Enceladus
    explanation: "Enceladus shoots tiger-stripe plumes of ice crystals and water vapor into space. These geysers feed Saturn's E-ring and confirm a warm subsurface global ocean."
  }
];

export const Quiz = () => {
  const { quizHighScore, updateQuizHighScore } = useSimulation();

  const [quizStarted, setQuizStarted] = useState(false);
  const [currentQuestionIdx, setCurrentQuestionIdx] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState(false);
  const [score, setScore] = useState(0);
  const [quizCompleted, setQuizCompleted] = useState(false);

  // Randomize questions order
  const quizQuestions = useMemo(() => {
    return [...QUESTIONS_POOL].sort(() => 0.5 - Math.random());
  }, [quizStarted]);

  const activeQuestion = quizQuestions[currentQuestionIdx];

  const handleStartQuiz = () => {
    setScore(0);
    setCurrentQuestionIdx(0);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setQuizCompleted(false);
    setQuizStarted(true);
  };

  const handleSelectOption = (idx) => {
    if (isAnswerSubmitted) return;
    setSelectedOption(idx);
  };

  const handleSubmitAnswer = () => {
    if (selectedOption === null || isAnswerSubmitted) return;
    
    if (selectedOption === activeQuestion.answer) {
      setScore((prev) => prev + 1);
    }
    setIsAnswerSubmitted(true);
  };

  const handleNext = () => {
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    
    if (currentQuestionIdx + 1 < quizQuestions.length) {
      setCurrentQuestionIdx((prev) => prev + 1);
    } else {
      setQuizCompleted(true);
      updateQuizHighScore(score + (selectedOption === activeQuestion.answer ? 1 : 0));
    }
  };

  // Compute Rank based on high score
  const computedRank = useMemo(() => {
    const s = quizHighScore;
    if (s >= 10) return { title: "GRAND COMMANDER", col: "text-plasma-pink text-glow-purple", desc: "Supreme master of the solar matrix.", badge: "✦✦✦✦" };
    if (s >= 8) return { title: "MISSION OFFICER", col: "text-cyber-blue text-glow-blue", desc: "Expert pilot with deep celestial charting knowledge.", badge: "✦✦✦" };
    if (s >= 5) return { title: "SYSTEM SPECIALIST", col: "text-solar-gold text-glow-gold", desc: "Qualified diagnostic analyst of planetary spheres.", badge: "✦✦" };
    return { title: "ACADEMY CADET", col: "text-white/60", desc: "Training pilot beginning deep-space charting.", badge: "✦" };
  }, [quizHighScore]);

  return (
    <div className="w-screen min-h-screen bg-space-black text-white flex flex-col relative font-sans overflow-x-hidden pb-12">
      <Navbar />

      {/* Header */}
      <div className="w-full max-w-4xl mx-auto px-6 pt-24 pb-2 text-center z-20">
        <span className="text-[10px] font-orbitron tracking-widest text-cyber-blue text-glow-blue font-bold">
          ACADEMY LABS
        </span>
        <h1 className="text-3xl lg:text-4xl font-orbitron font-extrabold text-white mt-1">
          COSMIC ACADEMY BOARDING
        </h1>
        <p className="text-xs text-white/50 font-light mt-0.5">
          Validate your knowledge, earn flight ranks, and unlock interstellar command credentials.
        </p>
      </div>

      <div className="flex-1 w-full max-w-3xl mx-auto px-6 z-10 flex flex-col justify-center items-stretch mt-4">
        
        {/* State 1: Start Boarding / Welcome Screen */}
        {!quizStarted && !quizCompleted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-panel rounded-3xl p-8 border-white/5 text-center space-y-6 shadow-glow-blue"
          >
            <div className="flex justify-center">
              <div className="p-6 bg-cyber-blue/10 border border-cyber-blue/20 text-cyber-blue rounded-full shadow-glow-blue animate-pulse">
                <Award className="w-16 h-16" />
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-orbitron font-extrabold">ACADEMY STATUS CENTER</h2>
              <div className="flex justify-center items-center gap-4 text-xs font-orbitron mt-2">
                <div className="px-3 py-1 bg-white/5 rounded-md border border-white/5">
                  HIGH SCORE: <span className="text-cyber-blue font-bold">{quizHighScore}/10</span>
                </div>
                <div className="px-3 py-1 bg-white/5 rounded-md border border-white/5">
                  RANK: <span className={`font-bold ${computedRank.col}`}>{computedRank.title}</span>
                </div>
              </div>
              <p className="text-xs text-white/40 italic mt-1">{computedRank.desc}</p>
            </div>

            <p className="text-xs text-white/60 max-w-md mx-auto leading-relaxed">
              To earn promotion, you must complete the Interstellar Telemetry Test. You will be evaluated on orbital physics, moon systems, and space probe histories.
            </p>

            <button
              onClick={handleStartQuiz}
              className="px-8 py-4 bg-cyber-blue text-space-black font-orbitron font-bold text-xs tracking-widest rounded-xl hover:bg-white transition-all shadow-glow-blue active:scale-98"
            >
              COMMENCE BOARDING EXAM
            </button>
          </motion.div>
        )}

        {/* State 2: Active Exam Q&A */}
        {quizStarted && !quizCompleted && (
          <div className="space-y-6">
            
            {/* Header progress tracker */}
            <div className="flex justify-between items-center text-xs font-orbitron text-white/40">
              <span>QUESTION {currentQuestionIdx + 1} OF {quizQuestions.length}</span>
              <span className="text-cyber-blue">EXAM IN PROGRESS</span>
            </div>

            {/* Progress Bar */}
            <div className="h-1 w-full bg-white/5 rounded-full overflow-hidden">
              <div
                className="h-full bg-cyber-blue shadow-glow-blue transition-all duration-300"
                style={{ width: `${((currentQuestionIdx + 1) / quizQuestions.length) * 100}%` }}
              />
            </div>

            {/* Question Card */}
            <motion.div
              key={currentQuestionIdx}
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="glass-panel rounded-3xl p-6 border-white/5 space-y-6"
            >
              <h3 className="text-base md:text-lg font-medium leading-relaxed">
                {activeQuestion.question}
              </h3>

              {/* Options Grid */}
              <div className="grid grid-cols-1 gap-3">
                {activeQuestion.options.map((opt, idx) => {
                  const isSelected = selectedOption === idx;
                  const isCorrect = activeQuestion.answer === idx;
                  let optStyle = "bg-white/5 border-white/5 hover:bg-white/10 hover:border-white/20 text-white/80";

                  if (isAnswerSubmitted) {
                    if (isCorrect) {
                      optStyle = "bg-green-500/20 border-green-500 text-green-400 font-bold shadow-[0_0_15px_rgba(34,197,94,0.15)]";
                    } else if (isSelected) {
                      optStyle = "bg-red-500/20 border-red-500 text-red-400 font-bold shadow-[0_0_15px_rgba(239,68,68,0.15)]";
                    } else {
                      optStyle = "bg-white/5 border-white/5 text-white/30";
                    }
                  } else if (isSelected) {
                    optStyle = "bg-cyber-blue/15 border-cyber-blue text-cyber-blue shadow-glow-blue font-bold";
                  }

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(idx)}
                      disabled={isAnswerSubmitted}
                      className={`w-full text-left p-4 rounded-xl border text-xs font-orbitron tracking-widest flex items-center justify-between transition-all ${optStyle}`}
                    >
                      <span>{opt.toUpperCase()}</span>
                      {isAnswerSubmitted && isCorrect && <CheckCircle2 className="w-4 h-4 text-green-400" />}
                      {isAnswerSubmitted && isSelected && !isCorrect && <XCircle className="w-4 h-4 text-red-400" />}
                    </button>
                  );
                })}
              </div>

              {/* Action and feedback block */}
              <AnimatePresence>
                {isAnswerSubmitted && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    className="p-4 bg-white/5 rounded-2xl border border-white/5 space-y-2 mt-4"
                  >
                    <span className="text-[9px] font-orbitron font-bold text-cyber-blue tracking-widest">DIAGNOSTICS EXPLANATION</span>
                    <p className="text-xs text-white/70 leading-relaxed font-light">
                      {activeQuestion.explanation}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>

              {/* Next/Submit Button */}
              <div className="flex justify-end pt-4 border-t border-white/5">
                {!isAnswerSubmitted ? (
                  <button
                    onClick={handleSubmitAnswer}
                    disabled={selectedOption === null}
                    className="px-6 py-3 bg-cyber-blue disabled:bg-white/5 disabled:border-white/5 disabled:text-white/20 text-space-black font-orbitron font-bold text-xs tracking-widest rounded-xl hover:bg-white transition-all shadow-glow-blue border border-transparent"
                  >
                    SUBMIT VECTOR
                  </button>
                ) : (
                  <button
                    onClick={handleNext}
                    className="px-6 py-3 bg-white/10 hover:bg-white/25 text-white font-orbitron font-bold text-xs tracking-widest rounded-xl flex items-center gap-1.5 transition-all"
                  >
                    CONTINUE EXAM
                    <ChevronRight className="w-4 h-4" />
                  </button>
                )}
              </div>

            </motion.div>
          </div>
        )}

        {/* State 3: Quiz Finished / Results Page */}
        {quizCompleted && (
          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            className="glass-panel rounded-3xl p-8 border-white/5 text-center space-y-6 shadow-glow-blue"
          >
            <div className="flex justify-center">
              <div className="p-5 bg-white/5 border border-white/5 rounded-full relative">
                <AwardIcon className={`w-16 h-16 ${score >= 5 ? "text-cyber-blue text-glow-blue" : "text-white/40"}`} />
              </div>
            </div>

            <div className="space-y-2">
              <h2 className="text-2xl font-orbitron font-extrabold">EXAM DIAGNOSTICS</h2>
              <div className="text-5xl font-orbitron font-black text-cyber-blue text-glow-blue mt-2">
                {score}/10
              </div>
              <div className="text-[10px] font-orbitron text-white/40 tracking-wider">
                {score >= 8 ? "PROMOTED TO HIGHER STATUS" : score >= 5 ? "CREDENTIALS NOMINAL" : "BOARDING REJECTED - ADDITIONAL TRAINING REQUIRED"}
              </div>
            </div>

            <div className="p-4 bg-white/5 border border-white/5 rounded-2xl max-w-md mx-auto space-y-1">
              <span className="text-[9px] font-orbitron text-white/30 tracking-widest uppercase">ACADEMY RANK SECURED</span>
              <div className={`text-sm font-orbitron font-bold ${computedRank.col}`}>
                {computedRank.badge} {computedRank.title}
              </div>
              <p className="text-xs text-white/60 leading-normal italic font-light pt-1">{computedRank.desc}</p>
            </div>

            <div className="flex gap-4 justify-center items-center">
              <button
                onClick={handleStartQuiz}
                className="px-6 py-3 bg-cyber-blue text-space-black font-orbitron font-bold text-xs tracking-widest rounded-xl hover:bg-white transition-all shadow-glow-blue flex items-center gap-1.5"
              >
                <RefreshCw className="w-4 h-4" />
                RE-RUN EXAM
              </button>
              
              <Link
                to="/explorer"
                className="px-6 py-3 bg-white/5 border border-white/10 hover:border-white/20 hover:bg-white/10 text-white font-orbitron text-xs tracking-widest rounded-xl transition-all"
              >
                RETURN TO GRID
              </Link>
            </div>

          </motion.div>
        )}

      </div>
    </div>
  );
};

export default Quiz;
