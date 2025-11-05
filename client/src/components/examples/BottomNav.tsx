import { useState } from 'react';
import { BottomNav } from '../BottomNav';
import '../../lib/i18n';

export default function BottomNavExample() {
  const [currentTab, setCurrentTab] = useState('dashboard');

  return (
    <div className="h-32 relative">
      <BottomNav currentTab={currentTab} onTabChange={setCurrentTab} />
    </div>
  );
}
