import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Card } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { ProgressCard } from '@/components/ProgressCard';
import { Coins, PieChart, HandshakeIcon } from 'lucide-react';
import { AfricanPattern } from '@/components/AfricanPattern';

const motivationalQuotes = [
  "Small steps lead to great wealth",
  "Invest to ynısla yourself",
  "Your future is bright with savings",
  "Every coin counts towards your dreams"
];

export default function Dashboard() {
  const { t } = useTranslation();
  const [currentQuote] = useState(motivationalQuotes[Math.floor(Math.random() * motivationalQuotes.length)]);

  const quickLinks = [
    { icon: Coins, label: t('savings_challenge'), id: 'savings' },
    { icon: PieChart, label: t('budgeting'), id: 'budgeting' },
    { icon: HandshakeIcon, label: t('mentorship'), id: 'mentorship' },
  ];

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="bg-primary relative overflow-hidden">
        <AfricanPattern />
        
        <div className="relative z-10 p-6 pb-8 space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="font-serif font-bold text-2xl text-primary-foreground">
                {t('hello_royal')}
              </h1>
            </div>
            <Avatar className="w-12 h-12 border-2 border-accent">
              <AvatarImage src="" />
              <AvatarFallback className="bg-accent text-accent-foreground font-semibold">
                RR
              </AvatarFallback>
            </Avatar>
          </div>

          <ProgressCard goal={50000} achieved={15500} />
        </div>
      </div>

      <div className="p-6 space-y-6">
        <div>
          <h2 className="font-serif font-bold text-3xl mb-4">
            {t('path_to_prosperity')}
          </h2>

          <Card className="p-6 bg-gradient-to-br from-primary/10 to-accent/5">
            <div className="flex items-start gap-3">
              <div className="text-5xl">"</div>
              <p className="text-lg italic pt-2 text-foreground/90">{currentQuote}</p>
              <div className="text-5xl self-end">"</div>
            </div>
          </Card>
        </div>

        <div>
          <h3 className="font-semibold text-lg mb-4">{t('quick_links')}</h3>
          <div className="space-y-3">
            {quickLinks.map((link) => {
              const Icon = link.icon;
              return (
                <Card
                  key={link.id}
                  className="p-4 hover-elevate active-elevate-2 cursor-pointer"
                  onClick={() => console.log(`Navigate to ${link.id}`)}
                  data-testid={`button-quick-link-${link.id}`}
                >
                  <div className="flex items-center gap-4">
                    <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center flex-shrink-0">
                      <Icon className="w-6 h-6 text-accent-foreground" />
                    </div>
                    <span className="font-medium text-card-foreground">{link.label}</span>
                  </div>
                </Card>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
