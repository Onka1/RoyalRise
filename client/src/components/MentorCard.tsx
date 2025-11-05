import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';

interface MentorCardProps {
  name: string;
  expertise: string[];
  image?: string;
  onRequestMentorship?: () => void;
}

export function MentorCard({ name, expertise, image, onRequestMentorship }: MentorCardProps) {
  const initials = name
    .split(' ')
    .map(n => n[0])
    .join('')
    .toUpperCase();

  return (
    <Card className="p-6">
      <div className="flex flex-col items-center text-center gap-4">
        <Avatar className="w-20 h-20">
          <AvatarImage src={image} alt={name} />
          <AvatarFallback className="text-lg bg-primary text-primary-foreground">
            {initials}
          </AvatarFallback>
        </Avatar>
        <div className="space-y-2">
          <h3 className="font-serif font-bold text-lg">{name}</h3>
          <div className="flex flex-wrap gap-2 justify-center">
            {expertise.map((skill, i) => (
              <Badge
                key={i}
                variant="secondary"
                className="text-xs"
                data-testid={`badge-expertise-${skill.toLowerCase()}`}
              >
                {skill}
              </Badge>
            ))}
          </div>
        </div>
        <Button
          variant="default"
          className="w-full bg-accent text-accent-foreground hover-elevate active-elevate-2"
          onClick={onRequestMentorship}
          data-testid="button-request-mentorship"
        >
          Request Mentorship
        </Button>
      </div>
    </Card>
  );
}
