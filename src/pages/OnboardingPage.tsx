import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { ChevronLeft } from 'lucide-react';
import CareerStep from '@/components/onboarding/CareerStep';
import InterestsStep from '@/components/onboarding/InterestsStep';
import AvailabilityStep from '@/components/onboarding/AvailabilityStep';

export default function OnboardingPage() {
  const navigate = useNavigate();
  const [step, setStep] = useState(1);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const [slideDirection, setSlideDirection] = useState<'left' | 'right'>('right');
  const [formData, setFormData] = useState({
    career: '',
    cycle: '',
    interests: [] as string[],
    availability: {} as Record<string, boolean[]>
  });

  const totalSteps = 3;

  const handleNext = () => {
    if (step < totalSteps) {
      setSlideDirection('left');
      setIsTransitioning(true);
      setTimeout(() => {
        setStep(step + 1);
        setIsTransitioning(false);
      }, 300);
    } else {
      // Save to localStorage and navigate to home
      localStorage.setItem('userProfile', JSON.stringify(formData));
      navigate('/home');
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setSlideDirection('right');
      setIsTransitioning(true);
      setTimeout(() => {
        setStep(step - 1);
        setIsTransitioning(false);
      }, 300);
    } else {
      navigate('/');
    }
  };

  const canProceed = () => {
    switch (step) {
      case 1:
        return formData.career && formData.cycle;
      case 2:
        return formData.interests.length >= 3;
      case 3:
        return formData.availability?.weeklyHours;
      default:
        return false;
    }
  };

  return (
    <div className="min-h-screen bg-[#0f0f1a] flex flex-col relative overflow-hidden">
      {/* Animated gradient background */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-purple-600/20 rounded-full blur-3xl animate-pulse" />
        <div className="absolute top-1/3 -left-32 w-80 h-80 bg-violet-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }} />
        <div className="absolute -bottom-40 right-20 w-72 h-72 bg-fuchsia-500/15 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }} />
      </div>

      {/* Header */}
      <div className="relative z-10 px-6 pt-6 pb-4">
        <div className="max-w-md mx-auto flex items-center justify-between">
          <button 
            onClick={handleBack} 
            className="w-10 h-10 flex items-center justify-center hover:bg-white/10 rounded-full transition-all duration-300 active:scale-95"
          >
            <ChevronLeft className="w-6 h-6 text-white/80" />
          </button>
          <button 
            onClick={() => navigate('/home')}
            className="text-white/60 hover:text-white/90 text-sm font-medium transition-colors duration-300"
          >
            Saltar
          </button>
        </div>
        
        {/* Step indicators */}
        <div className="max-w-md mx-auto mt-6 flex items-center gap-2">
          {[1, 2, 3].map((s) => (
            <div
              key={s}
              className={`h-1 rounded-full flex-1 transition-all duration-500 ${
                s === step 
                  ? 'bg-gradient-to-r from-violet-500 to-fuchsia-500' 
                  : s < step 
                    ? 'bg-violet-500/60' 
                    : 'bg-white/20'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-y-auto relative z-10">
        <div 
          className={`max-w-md mx-auto px-6 py-6 transition-all duration-300 ease-out ${
            isTransitioning 
              ? slideDirection === 'left' 
                ? 'opacity-0 -translate-x-8' 
                : 'opacity-0 translate-x-8'
              : 'opacity-100 translate-x-0'
          }`}
        >
          {step === 1 && <CareerStep formData={formData} setFormData={setFormData} />}
          {step === 2 && <InterestsStep formData={formData} setFormData={setFormData} />}
          {step === 3 && <AvailabilityStep formData={formData} setFormData={setFormData} />}
        </div>
      </div>

      {/* Footer */}
      <div className="relative z-10 px-6 pb-8 pt-4">
        <div className="max-w-md mx-auto">
          <Button
            onClick={handleNext}
            disabled={!canProceed()}
            className={`w-full h-14 rounded-full font-semibold text-lg transition-all duration-500 transform active:scale-[0.98] ${
              canProceed()
                ? 'bg-gradient-to-r from-violet-500 via-fuchsia-500 to-pink-500 hover:from-violet-600 hover:via-fuchsia-600 hover:to-pink-600 text-white shadow-lg shadow-fuchsia-500/30'
                : 'bg-white/10 text-white/40 cursor-not-allowed'
            }`}
          >
            {step === totalSteps ? 'Comenzar' : 'Continuar'}
          </Button>
        </div>
      </div>
    </div>
  );
}
