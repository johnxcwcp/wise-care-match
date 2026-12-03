import React, { useState, useMemo } from "react";
import { trackEvent } from "@/lib/analytics";
import Header from "@/components/Header";
import Quiz from "@/components/Quiz";
import Results from "@/components/Results";
import CliniciansVideoCarousel from "@/components/CliniciansVideoCarousel";
import SEOHead from "@/components/SEOHead";
import { QuizAnswers, Therapist } from "@/types";
import { matchTherapists, MatchResult } from "@/utils/matchTherapists";
import { useQuery } from "@tanstack/react-query";
import { supabase } from "@/integrations/supabase/client";
import { mapLocationFields } from "@/lib/clinicLocations";
import { toast } from "sonner";
const Index: React.FC = () => {
  const [quizCompleted, setQuizCompleted] = useState(false);
  const [quizAnswers, setQuizAnswers] = useState<QuizAnswers | null>(null);
  const {
    data: therapists = []
  } = useQuery({
    queryKey: ['therapists-public'],
    queryFn: async () => {
      const {
        data: therapistsData,
        error: therapistsError
      } = await (supabase as any).from('therapists').select(`
          *,
          therapist_availability(availability),
          therapist_modalities(modality),
          therapist_specialties(specialty),
          therapist_languages(language),
          therapist_session_types(session_type),
          therapist_client_types(client_type),
          therapist_services(service)
        `);
      if (therapistsError) {
        toast.error('Error fetching therapists');
        console.error(therapistsError);
        return [];
      }
      return therapistsData.map((therapist: any) => ({
        id: therapist.id,
        name: therapist.name,
        pronouns: therapist.pronouns || '',
        designation: therapist.designation || '',
        bio: therapist.bio || '',
        photo: therapist.photo || '',
        gender: therapist.gender || '',
        bookingLink: therapist.booking_link || '',
        customMessage: therapist.custom_message || '',
        extendedBio: therapist.extended_bio || '',
        introVideoUrl: therapist.intro_video_url || '',
        availability: therapist.therapist_availability?.map((a: any) => a.availability) || [],
        modalities: therapist.therapist_modalities?.map((m: any) => m.modality) || [],
        specialties: therapist.therapist_specialties?.map((s: any) => s.specialty) || [],
        languages: therapist.therapist_languages?.map((l: any) => l.language) || [],
        sessionType: therapist.therapist_session_types?.map((st: any) => st.session_type) || [],
        clientTypes: therapist.therapist_client_types?.map((ct: any) => ct.client_type) || [],
        services: therapist.therapist_services?.map((s: any) => s.service) || [],
        ...mapLocationFields(therapist)
      }));
    }
  });
  const matchResult: MatchResult = useMemo(
    () => (quizAnswers ? matchTherapists(therapists, quizAnswers) : { bestMatches: [], otherMatches: [], modes: {} }),
    [therapists, quizAnswers]
  );
  const handleQuizComplete = (answers: QuizAnswers) => {
    const result = matchTherapists(therapists, answers);
    trackEvent("quiz_completed", { perfect_match: result.bestMatches.length > 0 });
    setQuizAnswers(answers);
    setQuizCompleted(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const handleRestartQuiz = () => {
    setQuizCompleted(false);
    setQuizAnswers(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  return <div className="min-h-screen flex flex-col">
      <SEOHead />
      <Header />
      
      <main className="flex-1">
        <div className="max-w-7xl mx-auto px-4 pt-12 pb-10 sm:pt-20">
          {!quizCompleted ? <div className="mb-10 text-center max-w-3xl mx-auto animate-fade-in">
              <span className="eyebrow-pill mb-6">
                <span className="h-1.5 w-1.5 rounded-full bg-cwcp-green" aria-hidden="true" />
                Takes about 2 minutes
              </span>
              <h1 className="text-4xl sm:text-6xl leading-[1.05] font-normal text-cwcp-green mb-5">
                Explore Therapist Options With Ease
              </h1>
              <p className="text-cwcp-darkgray text-lg sm:text-xl max-w-xl mx-auto">
                Answer a few questions to help us recommend you a therapist for your needs.
              </p>
            </div> : null}
          
          {quizCompleted && quizAnswers ? <Results matchResult={matchResult} answers={quizAnswers} onAnswersChange={setQuizAnswers} onRestartQuiz={handleRestartQuiz} /> : <Quiz therapists={therapists} onComplete={handleQuizComplete} />}
        </div>

        {/* Clinicians Video Carousel - only show when quiz is not completed */}
        {!quizCompleted && <div className="border-t border-border/60 bg-card/60 backdrop-blur-sm">
            <CliniciansVideoCarousel therapists={therapists} />
          </div>}
      </main>
    </div>;
};
export default Index;