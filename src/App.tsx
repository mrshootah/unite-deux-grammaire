import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, 
  CheckCircle2, 
  ChevronLeft, 
  ChevronRight, 
  GraduationCap, 
  Home, 
  Lightbulb, 
  Trophy,
  XCircle
} from 'lucide-react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { UNITS } from './constants';
import { Unit, Exercise } from './types';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export default function App() {
  const [currentUnit, setCurrentUnit] = useState<Unit | null>(null);
  const [exerciseIndex, setExerciseIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [showFeedback, setShowFeedback] = useState<Record<string, boolean>>({});
  const [isCompleted, setIsCompleted] = useState(false);

  const handleSelectUnit = (unit: Unit) => {
    setCurrentUnit(unit);
    setExerciseIndex(0);
    setAnswers({});
    setShowFeedback({});
    setIsCompleted(false);
  };

  const handleAnswerChange = (exerciseId: string, value: string) => {
    setAnswers(prev => ({ ...prev, [exerciseId]: value }));
    setShowFeedback(prev => ({ ...prev, [exerciseId]: true }));
  };

  const currentExercise = currentUnit?.exercises[exerciseIndex];
  const isCorrect = currentExercise && answers[currentExercise.id] === currentExercise.correctAnswer;

  const nextExercise = () => {
    if (currentUnit && exerciseIndex < currentUnit.exercises.length - 1) {
      setExerciseIndex(prev => prev + 1);
    } else {
      setIsCompleted(true);
    }
  };

  const progress = currentUnit ? ((exerciseIndex + (isCompleted ? 1 : 0)) / currentUnit.exercises.length) * 100 : 0;

  return (
    <div className="min-h-screen bg-[#F5F5F0] text-[#1A1A1A] font-sans selection:bg-[#00FF00] selection:text-black">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b-2 border-black px-6 py-4 flex items-center justify-between">
        <div 
          className="flex items-center gap-2 cursor-pointer group"
          onClick={() => setCurrentUnit(null)}
        >
          <div className="w-10 h-10 bg-black text-[#00FF00] flex items-center justify-center rounded-lg rotate-[-3deg] group-hover:rotate-0 transition-transform">
            <GraduationCap size={24} />
          </div>
          <h1 className="text-2xl font-black tracking-tighter uppercase italic">Salut !</h1>
        </div>
        
        {currentUnit && (
          <div className="hidden md:flex items-center gap-4">
            <div className="h-2 w-48 bg-gray-200 rounded-full overflow-hidden border border-black">
              <motion.div 
                className="h-full bg-[#00FF00]"
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
              />
            </div>
            <span className="font-mono text-xs font-bold">{Math.round(progress)}%</span>
          </div>
        )}

        <nav className="flex items-center gap-4">
          <button 
            onClick={() => setCurrentUnit(null)}
            className="p-2 hover:bg-gray-100 rounded-full transition-colors"
          >
            <Home size={20} />
          </button>
        </nav>
      </header>

      <main className="max-w-4xl mx-auto p-6 md:p-12">
        <AnimatePresence mode="wait">
          {!currentUnit ? (
            <motion.div
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-12"
            >
              <section className="text-center space-y-4">
                <h2 className="text-6xl md:text-8xl font-black tracking-tighter uppercase italic leading-none">
                  Apprendre le <br />
                  <span className="text-[#00FF00] drop-shadow-[4px_4px_0px_#000]">Français</span>
                </h2>
                <p className="text-xl font-medium text-gray-600 max-w-xl mx-auto">
                  Interaktive Grammatik-Übungen für den Schulalltag. Modern, schnell und effektiv.
                </p>
              </section>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {UNITS.map((unit, idx) => (
                  <motion.div
                    key={unit.id}
                    whileHover={{ scale: 1.02, rotate: idx % 2 === 0 ? 1 : -1 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => handleSelectUnit(unit)}
                    className="bg-white border-2 border-black p-8 rounded-2xl shadow-[8px_8px_0px_#000] cursor-pointer group"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <div className="w-12 h-12 bg-[#00FF00] border-2 border-black flex items-center justify-center rounded-xl">
                        <BookOpen size={24} />
                      </div>
                      <span className="font-mono text-xs font-bold opacity-50 uppercase tracking-widest">Unit {idx + 1}</span>
                    </div>
                    <h3 className="text-2xl font-black mb-2 uppercase italic">{unit.title}</h3>
                    <p className="text-gray-600 font-medium">{unit.description}</p>
                    <div className="mt-6 flex items-center gap-2 text-sm font-bold uppercase tracking-wider group-hover:translate-x-2 transition-transform">
                      Starten <ChevronRight size={16} />
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ) : isCompleted ? (
            <motion.div
              key="completed"
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center space-y-8 py-12"
            >
              <div className="relative inline-block">
                <motion.div
                  animate={{ rotate: [0, 10, -10, 0] }}
                  transition={{ repeat: Infinity, duration: 2 }}
                  className="w-32 h-32 bg-[#00FF00] border-4 border-black rounded-full flex items-center justify-center mx-auto shadow-[8px_8px_0px_#000]"
                >
                  <Trophy size={64} />
                </motion.div>
              </div>
              <div className="space-y-2">
                <h2 className="text-5xl font-black uppercase italic">Félicitations !</h2>
                <p className="text-xl font-medium text-gray-600">Du hast die Einheit "{currentUnit.title}" abgeschlossen.</p>
              </div>
              <button
                onClick={() => setCurrentUnit(null)}
                className="bg-black text-white px-8 py-4 rounded-xl font-black uppercase tracking-widest hover:bg-[#00FF00] hover:text-black transition-colors shadow-[4px_4px_0px_#000] active:translate-y-1 active:shadow-none"
              >
                Zurück zur Übersicht
              </button>
            </motion.div>
          ) : (
            <motion.div
              key="unit"
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -20 }}
              className="space-y-8"
            >
              {/* Grammar Info */}
              <section className="bg-white border-2 border-black p-8 rounded-2xl shadow-[8px_8px_0px_#000]">
                <div className="flex items-center gap-3 mb-6">
                  <Lightbulb className="text-[#00FF00]" size={32} />
                  <h3 className="text-3xl font-black uppercase italic tracking-tight">Grammatik-Check</h3>
                </div>
                <div className="space-y-8">
                  {currentUnit.grammar.map((g, i) => (
                    <div key={i} className="space-y-4">
                      <h4 className="text-xl font-bold border-l-4 border-[#00FF00] pl-4">{g.title}</h4>
                      <p className="text-gray-700 leading-relaxed font-medium">{g.content}</p>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {g.examples.map((ex, j) => (
                          <div key={j} className="bg-gray-50 p-4 border border-black rounded-xl font-mono text-sm">
                            <p className="font-bold text-blue-600">{ex.fr}</p>
                            <p className="text-gray-500 italic">{ex.de}</p>
                          </div>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              {/* Exercise */}
              <section className="space-y-6">
                <div className="flex items-center justify-between">
                  <h3 className="text-2xl font-black uppercase italic">Übung {exerciseIndex + 1}/{currentUnit.exercises.length}</h3>
                </div>
                
                <div className="bg-white border-2 border-black p-12 rounded-3xl shadow-[12px_12px_0px_#000] relative overflow-hidden">
                  <div className="absolute top-0 left-0 w-full h-2 bg-gray-100">
                    <motion.div 
                      className="h-full bg-black"
                      animate={{ width: `${((exerciseIndex) / currentUnit.exercises.length) * 100}%` }}
                    />
                  </div>

                  <div className="space-y-8">
                    <p className="text-3xl font-bold text-center leading-relaxed">
                      {currentExercise?.question.split('___').map((part, i, arr) => (
                        <React.Fragment key={i}>
                          {part}
                          {i < arr.length - 1 && (
                            <span className="inline-block mx-2 min-w-[120px] border-b-4 border-black text-[#00FF00] text-center">
                              {answers[currentExercise.id] || '...'}
                            </span>
                          )}
                        </React.Fragment>
                      ))}
                    </p>

                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                      {currentExercise?.options?.map((option) => (
                        <button
                          key={option}
                          onClick={() => handleAnswerChange(currentExercise.id, option)}
                          className={cn(
                            "py-4 px-6 border-2 border-black rounded-xl font-black uppercase tracking-widest transition-all",
                            answers[currentExercise.id] === option 
                              ? "bg-black text-white scale-95" 
                              : "bg-white hover:bg-gray-50 hover:-translate-y-1 shadow-[4px_4px_0px_#000] active:translate-y-1 active:shadow-none"
                          )}
                        >
                          {option}
                        </button>
                      ))}
                    </div>

                    {currentExercise?.hint && (
                      <div className="flex justify-center">
                        <button 
                          onClick={() => alert(`Tipp: ${currentExercise.hint}`)}
                          className="text-sm font-bold text-gray-400 hover:text-black flex items-center gap-1 transition-colors"
                        >
                          <Lightbulb size={14} /> Tipp anzeigen
                        </button>
                      </div>
                    )}

                    <AnimatePresence>
                      {showFeedback[currentExercise?.id || ''] && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          className={cn(
                            "flex items-center justify-center gap-2 p-4 rounded-xl border-2 border-black font-bold uppercase italic",
                            isCorrect ? "bg-[#00FF00] text-black" : "bg-red-500 text-white"
                          )}
                        >
                          {isCorrect ? (
                            <><CheckCircle2 size={24} /> Très bien !</>
                          ) : (
                            <><XCircle size={24} /> Dommage ! Versuch es nochmal.</>
                          )}
                        </motion.div>
                      )}
                    </AnimatePresence>

                    <div className="flex justify-end pt-4">
                      <button
                        disabled={!isCorrect}
                        onClick={nextExercise}
                        className={cn(
                          "flex items-center gap-2 px-8 py-4 rounded-xl font-black uppercase tracking-widest transition-all",
                          isCorrect 
                            ? "bg-black text-white hover:bg-gray-800 shadow-[4px_4px_0px_#000] active:translate-y-1 active:shadow-none" 
                            : "bg-gray-200 text-gray-400 cursor-not-allowed"
                        )}
                      >
                        {exerciseIndex === currentUnit.exercises.length - 1 ? 'Abschließen' : 'Nächste Frage'}
                        <ChevronRight size={20} />
                      </button>
                    </div>
                  </div>
                </div>
              </section>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Background Decoration */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden opacity-5">
        <div className="absolute top-20 left-10 text-[20rem] font-black rotate-12">FR</div>
        <div className="absolute bottom-20 right-10 text-[20rem] font-black -rotate-12">QUI</div>
      </div>
    </div>
  );
}
