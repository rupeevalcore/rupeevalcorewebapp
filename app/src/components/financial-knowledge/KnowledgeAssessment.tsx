"use client";

import React, { useState, useEffect } from "react";
import {
  LifeStageId,
  Question,
  KnowledgeLevel,
  CategoryResult,
  LearningRecommendation
} from "@/lib/financial-knowledge/types";
import { QUESTIONS, LIFE_STAGES } from "@/lib/financial-knowledge/questions";
import {
  getKnowledgeLevel,
  calculateCategoryBreakdown,
  getLearningRecommendations
} from "@/lib/financial-knowledge/scoring";

import LifeStageSelector from "./LifeStageSelector";
import QuestionCard from "./QuestionCard";
import ProgressIndicator from "./ProgressIndicator";
import KnowledgeResult from "./KnowledgeResult";
import AssessmentRegistration from "./AssessmentRegistration";

type AssessmentStep = "select-stage" | "registration" | "in-quiz" | "result";


const STORAGE_KEY = "rupeevalcore_assessment_session";

export default function KnowledgeAssessment() {
  const [step, setStep] = useState<AssessmentStep>("select-stage");
  const [selectedStage, setSelectedStage] = useState<LifeStageId | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [stageError,setStageError]=useState("");
  const [registrationSaved,setRegistrationSaved]=useState<boolean|null>(null);

  // Restore state from sessionStorage on client mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      const saved = sessionStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        const stage=LIFE_STAGES.find(item=>item.id===parsed?.selectedStage);
        const index=parsed?.currentQuestionIndex;
        if(stage&&Number.isInteger(index)&&index>=0&&index<QUESTIONS[stage.id].length&&parsed?.userAnswers&&typeof parsed.userAnswers==="object"&&!Array.isArray(parsed.userAnswers)){
          const validAnswers:Record<string,number>={};
          for(const q of QUESTIONS[stage.id]){const value=parsed.userAnswers[q.id];if(Number.isInteger(value)&&value>=0&&value<q.options.length)validAnswers[q.id]=value;}
          setSelectedStage(stage.id);setCurrentQuestionIndex(index);setUserAnswers(validAnswers);
          setSelectedOption(validAnswers[QUESTIONS[stage.id][index].id]??null);setStep("in-quiz");
        }else sessionStorage.removeItem(STORAGE_KEY);
      }
    } catch {
      // Ignore read errors
    }
  }, []);

  // Sync state to sessionStorage while in quiz
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      if (step === "in-quiz" && selectedStage) {
        sessionStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            selectedStage,
            currentQuestionIndex,
            userAnswers,
          })
        );
      }
    } catch {
      // Ignore write errors
    }
  }, [step, selectedStage, currentQuestionIndex, userAnswers]);

  const clearSessionState = () => {
    if (typeof window === "undefined") return;
    try {
      sessionStorage.removeItem(STORAGE_KEY);
    } catch {
      // Ignore remove errors
    }
  };

  const activeQuestions: Question[] = selectedStage ? QUESTIONS[selectedStage] : [];
  const currentQuestion: Question | undefined = activeQuestions[currentQuestionIndex];
  const stageConfig = LIFE_STAGES.find((s) => s.id === selectedStage);

  const handleStageSelect = (stageId: LifeStageId) => {
    setSelectedStage(stageId);
    setStageError("");
  };

  const handleContinue = () => {
    if (!selectedStage) {setStageError("Choose a learning stage to continue.");return;}
    setStageError("");setStep("registration");window.scrollTo({top:0,behavior:"smooth"});
  };

  const handleStartQuiz = (saved:boolean) => {
    if (!selectedStage) return;
    setRegistrationSaved(saved);
    clearSessionState();
    setCurrentQuestionIndex(0);
    setUserAnswers({});
    setSelectedOption(null);
    setStep("in-quiz");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleOptionSelect = (index: number) => {
    setSelectedOption(index);
  };

  const handleNextQuestion = () => {
    if (selectedOption === null || !currentQuestion) return;

    const newAnswers = {
      ...userAnswers,
      [currentQuestion.id]: selectedOption,
    };
    setUserAnswers(newAnswers);

    if (currentQuestionIndex + 1 < activeQuestions.length) {
      setCurrentQuestionIndex((prev) => prev + 1);
      const nextQ = activeQuestions[currentQuestionIndex + 1];
      setSelectedOption(newAnswers[nextQ?.id] ?? null);
      window.scrollTo({ top: 100, behavior: "smooth" });
    } else {
      clearSessionState();
      setStep("result");
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  };

  const handleRestart = () => {
    clearSessionState();
    setSelectedStage(null);setRegistrationSaved(null);setStageError("");
    setCurrentQuestionIndex(0);
    setUserAnswers({});
    setSelectedOption(null);
    setStep("select-stage");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const calculateFinalResults = () => {
    if (!selectedStage || activeQuestions.length === 0) return null;

    let score = 0;
    activeQuestions.forEach((q) => {
      if (userAnswers[q.id] === q.correctAnswer) {
        score += 1;
      }
    });

    const level: KnowledgeLevel = getKnowledgeLevel(score);
    const categoryBreakdown: CategoryResult[] = calculateCategoryBreakdown(activeQuestions, userAnswers);
    const recommendations: LearningRecommendation[] = getLearningRecommendations(categoryBreakdown, selectedStage);

    return { score, level, categoryBreakdown, recommendations };
  };

  const finalResults = step === "result" ? calculateFinalResults() : null;

  return (
    <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-6 md:py-10">
      {step === "select-stage" && (
        <LifeStageSelector
          selectedStage={selectedStage}
          onSelectStage={handleStageSelect}
          onStart={handleContinue}
          error={stageError}
        />
      )}

      {step==="registration" && selectedStage && <AssessmentRegistration stage={selectedStage} onBack={()=>setStep("select-stage")} onBegin={handleStartQuiz}/>}

      {step === "in-quiz" && currentQuestion && (
        <div className="max-w-3xl mx-auto">
          {registrationSaved===true&&<p role="status" className="p44-form-notice mb-3">Registration confirmed. Your quiz answers stay in this browser.</p>}
          {registrationSaved===false&&<p role="status" className="rv-form-note mb-3">Anonymous assessment · No registration details are required.</p>}
          <ProgressIndicator
            currentIndex={currentQuestionIndex}
            total={activeQuestions.length}
            stageLabel={stageConfig?.label || "Assessment"}
          />
          <QuestionCard
            question={currentQuestion}
            questionNumber={currentQuestionIndex + 1}
            totalQuestions={activeQuestions.length}
            selectedOption={selectedOption}
            onSelectOption={handleOptionSelect}
            onNext={handleNextQuestion}
            onRestart={handleRestart}
          />
        </div>
      )}

      {step === "result" && finalResults && selectedStage && (
        <KnowledgeResult
          score={finalResults.score}
          totalQuestions={activeQuestions.length}
          level={finalResults.level}
          categoryBreakdown={finalResults.categoryBreakdown}
          recommendations={finalResults.recommendations}
          questions={activeQuestions}
          userAnswers={userAnswers}
          selectedStage={selectedStage}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
}
