import Onboarding from '../../pages/Onboarding';
import '../../lib/i18n';

export default function OnboardingExample() {
  return <Onboarding onComplete={() => console.log('Onboarding complete')} />;
}
