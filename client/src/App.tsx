import { useState, useEffect } from 'react';
import { QueryClientProvider } from "@tanstack/react-query";
import { queryClient } from "./lib/queryClient";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import './lib/i18n';

import Onboarding from "./pages/Onboarding";
import Dashboard from "./pages/Dashboard";
import Learn from "./pages/Learn";
import Grow from "./pages/Grow";
import Connect from "./pages/Connect";
import MyJourney from "./pages/MyJourney";
import { BottomNav } from "./components/BottomNav";

export default function App() {
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [currentTab, setCurrentTab] = useState('dashboard');

  useEffect(() => {
    const completed = localStorage.getItem('onboarding_completed');
    if (completed === 'true') {
      setHasCompletedOnboarding(true);
    }
  }, []);

  const handleOnboardingComplete = () => {
    localStorage.setItem('onboarding_completed', 'true');
    setHasCompletedOnboarding(true);
    setCurrentTab('dashboard');
  };

  if (!hasCompletedOnboarding) {
    return (
      <QueryClientProvider client={queryClient}>
        <TooltipProvider>
          <Onboarding onComplete={handleOnboardingComplete} />
          <Toaster />
        </TooltipProvider>
      </QueryClientProvider>
    );
  }

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <div className="relative">
          {currentTab === 'dashboard' && <Dashboard />}
          {currentTab === 'learn' && <Learn />}
          {currentTab === 'grow' && <Grow />}
          {currentTab === 'connect' && <Connect />}
          {currentTab === 'my_journey' && <MyJourney />}
          
          <BottomNav currentTab={currentTab} onTabChange={setCurrentTab} />
        </div>
        <Toaster />
      </TooltipProvider>
    </QueryClientProvider>
  );
}
