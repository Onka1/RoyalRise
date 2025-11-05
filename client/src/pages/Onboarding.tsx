import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Button } from '@/components/ui/button';
import { Card } from '@/components/ui/card';
import { AfricanPattern } from '@/components/AfricanPattern';
import onboardingImagePath from '@assets/Gemini_Generated_Image_dj8xmcdj8xmcdj8x_1762343051587.png';

const languages = [
  { code: 'en', name: 'English', flag: '🇬🇧' },
  { code: 'zu', name: 'Zulu', flag: '🇿🇦' },
  { code: 'sw', name: 'Swahili', flag: '🇰🇪' },
  { code: 'fr', name: 'Français', flag: '🇫🇷' },
  { code: 'ar', name: 'العربية', flag: '🇸🇦' },
  { code: 'ha', name: 'Hausa', flag: '🇳🇬' },
];

interface OnboardingProps {
  onComplete: () => void;
}

export default function Onboarding({ onComplete }: OnboardingProps) {
  const { t, i18n } = useTranslation();
  const [showLanguages, setShowLanguages] = useState(false);
  const [selectedLang, setSelectedLang] = useState('en');

  const handleLanguageSelect = (code: string) => {
    setSelectedLang(code);
    i18n.changeLanguage(code);
    setShowLanguages(false);
  };

  if (showLanguages) {
    return (
      <div className="min-h-screen bg-primary flex flex-col items-center justify-center p-6 relative">
        <AfricanPattern />
        
        <div className="max-w-md w-full space-y-6 relative z-10">
          <div className="text-center space-y-2">
            <h1 className="font-serif font-bold text-3xl text-primary-foreground">
              {t('select_language')}
            </h1>
          </div>

          <div className="grid grid-cols-2 gap-3">
            {languages.map((lang) => (
              <Card
                key={lang.code}
                className={`p-4 cursor-pointer hover-elevate active-elevate-2 transition-all ${
                  selectedLang === lang.code ? 'border-accent border-2' : ''
                }`}
                onClick={() => handleLanguageSelect(lang.code)}
                data-testid={`button-language-${lang.code}`}
              >
                <div className="flex flex-col items-center gap-2">
                  <span className="text-3xl">{lang.flag}</span>
                  <span className="text-sm font-medium">{lang.name}</span>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-primary flex flex-col items-center justify-center p-6 relative overflow-hidden">
      <AfricanPattern />
      
      <div className="max-w-md w-full space-y-8 relative z-10 text-center">
        <div className="space-y-6">
          <img
            src={onboardingImagePath}
            alt="Royal Rise"
            className="w-full max-w-xs mx-auto rounded-2xl shadow-2xl"
          />
          
          <div className="space-y-3">
            <h1 className="font-serif font-bold text-4xl text-primary-foreground">
              {t('app_name')}
            </h1>
            <p className="text-primary-foreground/90 text-lg">E33B0A5 Mirrations</p>
          </div>

          <div className="space-y-3 text-primary-foreground/90">
            <p className="text-xl font-medium">{t('worthy')}</p>
            <p className="text-lg">{t('future_prosperous')}</p>
            <p className="text-lg">{t('unlock_potential')}</p>
          </div>
        </div>

        <div className="space-y-3">
          <Button
            onClick={onComplete}
            size="lg"
            className="w-full bg-accent text-accent-foreground text-lg h-14 rounded-full font-semibold hover-elevate active-elevate-2"
            data-testid="button-begin-journey"
          >
            {t('begin_journey')}
          </Button>

          <button
            onClick={() => setShowLanguages(true)}
            className="text-primary-foreground/70 text-sm hover:text-primary-foreground transition-colors"
            data-testid="button-change-language"
          >
            Change Language
          </button>
        </div>
      </div>
    </div>
  );
}
