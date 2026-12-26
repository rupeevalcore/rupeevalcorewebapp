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


const STORAGE_KEY = "rupeevalcore_registered_assessment_session_v1";
const LEGACY_STORAGE_KEY = "rupeevalcore_assessment_session";

export default function KnowledgeAssessment() {
  const [step, setStep] = useState<AssessmentStep>("select-stage");
  const [selectedStage, setSelectedStage] = useState<LifeStageId | null>(null);
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState<number>(0);
  const [userAnswers, setUserAnswers] = useState<Record<string, number>>({});
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [stageError,setStageError]=useState("");
  const [registrationTicket,setRegistrationTicket]=useState<string|null>(null);
  const [restoring,setRestoring]=useState(false);

  // Restore state from sessionStorage on client mount
  useEffect(() => {
    if (typeof window === "undefined") return;
    let active=true;
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),7000);
    const restore=async()=>{
      try{
        // Sessions created before mandatory registration cannot bypass the new gate.
        sessionStorage.removeItem(LEGACY_STORAGE_KEY);
        const saved=sessionStorage.getItem(STORAGE_KEY);
        if(!saved)return;
        setRestoring(true);
        const parsed=JSON.parse(saved),stage=LIFE_STAGES.find(item=>item.id===parsed?.selectedStage),index=parsed?.currentQuestionIndex,ticket=parsed?.registrationTicket;
        if(!stage||!Number.isInteger(index)||index<0||index>=QUESTIONS[stage.id].length||!parsed?.userAnswers||typeof parsed.userAnswers!=="object"||Array.isArray(parsed.userAnswers)||typeof ticket!=="string"||ticket.length>512||!/^[A-Za-z0-9_-]+\.[A-Za-z0-9_-]+$/.test(ticket))throw new Error("Invalid session");
        const response=await fetch("/api/assessment",{cache:"no-store",headers:{"X-Assessment-Session":ticket},signal:controller.signal});
        const data=response.ok?await response.json():null;
        if(data?.registrationStage!==stage.id)throw new Error("Registration not confirmed");
        if(!active)return;
        const validAnswers:Record<string,number>={};
        for(const q of QUESTIONS[stage.id]){const value=parsed.userAnswers[q.id];if(Number.isInteger(value)&&value>=0&&value<q.options.length)validAnswers[q.id]=value;}
        setRegistrationTicket(ticket);setSelectedStage(stage.id);setCurrentQuestionIndex(index);setUserAnswers(validAnswers);
        setSelectedOption(validAnswers[QUESTIONS[stage.id][index].id]??null);setStep("in-quiz");
      }catch{
        if(active){try{sessionStorage.removeItem(STORAGE_KEY);}catch{}setStageError("Your previous registration session could not be verified. Please register to start a new assessment.");}
      }finally{clearTimeout(timer);if(active)setRestoring(false);}
    };
    void restore();
    return()=>{active=false;controller.abort();clearTimeout(timer);};
  }, []);

  // Sync state to sessionStorage while in quiz
  useEffect(() => {
    if (typeof window === "undefined") return;
    try {
      if (step === "in-quiz" && selectedStage && registrationTicket) {
        sessionStorage.setItem(
          STORAGE_KEY,
          JSON.stringify({
            selectedStage,
            currentQuestionIndex,
            userAnswers,
            registrationTicket,
          })
        );
      }
    } catch {
      // Ignore write errors
    }
  }, [step, selectedStage, currentQuestionIndex, userAnswers, registrationTicket]);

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

  const handleStartQuiz = (ticket:string) => {
    if (!selectedStage || !ticket) return;
    setRegistrationTicket(ticket);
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
    if (selectedOption === null || !currentQuestion || !registrationTicket) return;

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
    setSelectedStage(null);setRegistrationTicket(null);setStageError("");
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

  const finalResults = step === "result" && registrationTicket ? calculateFinalResults() : null;

  if(restoring)return <div className="w-full max-w-4xl mx-auto px-4 sm:px-6 py-6" role="status">Checking your assessment session…</div>;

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

      {step === "in-quiz" && currentQuestion && registrationTicket && (
        <div className="max-w-3xl mx-auto">
          <p role="status" className="p44-form-notice mb-3">Registration confirmed. Your quiz answers stay in this browser.</p>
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
