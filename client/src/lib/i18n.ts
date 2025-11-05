import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      app_name: "Royal Rise",
      tagline: "E33B0A5 Mirrations",
      worthy: "You are worthy of wealth",
      future_prosperous: "Your future of prosperous",
      unlock_potential: "Unlock your potential",
      begin_journey: "Begin Your Journey",
      hello_royal: "Hello, Royal!",
      path_to_prosperity: "Your Path to Prosperity",
      quick_links: "Quick Links",
      savings_challenge: "Savings Challenge",
      budgeting: "Budgeting",
      mentorship: "Mentorship",
      learn: "Learn",
      grow: "Grow",
      connect: "Connect",
      my_journey: "My Journey",
      select_language: "Select Your Language"
    }
  },
  zu: {
    translation: {
      app_name: "Royal Rise",
      worthy: "Ufanele ukuba nengcebo",
      begin_journey: "Qala Uhambo Lwakho",
      learn: "Funda",
      grow: "Khula",
      connect: "Xhumana",
      my_journey: "Uhambo Lwami"
    }
  },
  sw: {
    translation: {
      app_name: "Royal Rise",
      worthy: "Unastahili utajiri",
      begin_journey: "Anza Safari Yako",
      learn: "Jifunze",
      grow: "Kua",
      connect: "Unganisha",
      my_journey: "Safari Yangu"
    }
  },
  fr: {
    translation: {
      app_name: "Royal Rise",
      worthy: "Vous méritez la richesse",
      begin_journey: "Commencez Votre Voyage",
      learn: "Apprendre",
      grow: "Grandir",
      connect: "Connecter",
      my_journey: "Mon Voyage"
    }
  },
  ar: {
    translation: {
      app_name: "Royal Rise",
      worthy: "أنت تستحق الثروة",
      begin_journey: "ابدأ رحلتك",
      learn: "تعلم",
      grow: "تنمو",
      connect: "تواصل",
      my_journey: "رحلتي"
    }
  },
  ha: {
    translation: {
      app_name: "Royal Rise",
      worthy: "Kun cancanci da arziki",
      begin_journey: "Fara Tafiyarka",
      learn: "Koyi",
      grow: "Girma",
      connect: "Haɗu",
      my_journey: "Tafiyata"
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
