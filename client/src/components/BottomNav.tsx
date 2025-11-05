import { Home, Brain, TrendingUp, Users, Star } from 'lucide-react';
import { useTranslation } from 'react-i18next';

interface BottomNavProps {
  currentTab: string;
  onTabChange: (tab: string) => void;
}

export function BottomNav({ currentTab, onTabChange }: BottomNavProps) {
  const { t } = useTranslation();

  const tabs = [
    { id: 'dashboard', icon: Home, label: 'Home' },
    { id: 'learn', icon: Brain, label: t('learn') },
    { id: 'grow', icon: TrendingUp, label: t('grow') },
    { id: 'connect', icon: Users, label: t('connect') },
    { id: 'my_journey', icon: Star, label: t('my_journey') },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-primary border-t border-primary-border shadow-lg z-50">
      <div className="flex items-center justify-around max-w-2xl mx-auto h-16 px-2">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = currentTab === tab.id;
          
          return (
            <button
              key={tab.id}
              onClick={() => onTabChange(tab.id)}
              data-testid={`button-nav-${tab.id}`}
              className={`flex flex-col items-center justify-center min-w-0 flex-1 gap-1 transition-colors ${
                isActive ? 'text-accent' : 'text-primary-foreground/70'
              }`}
            >
              <Icon className={`w-5 h-5 ${isActive ? 'text-accent' : ''}`} />
              <span className={`text-xs font-medium ${isActive ? 'text-accent' : ''}`}>
                {tab.label}
              </span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
