import { MentorCard } from '@/components/MentorCard';
import { Card } from '@/components/ui/card';
import { useToast } from '@/hooks/use-toast';

const mentors = [
  {
    name: 'Amara Okafor',
    expertise: ['Investing', 'Retirement'],
    image: ''
  },
  {
    name: 'Zainab Hassan',
    expertise: ['Budgeting', 'Savings'],
    image: ''
  },
  {
    name: 'Thandiwe Mwangi',
    expertise: ['Business', 'Entrepreneurship'],
    image: ''
  }
];

const successStories = [
  {
    name: 'Fatima',
    story: 'Saved R20,000 in 6 months for her business'
  },
  {
    name: 'Nandi',
    story: 'Paid off debt and started investing'
  },
  {
    name: 'Aisha',
    story: 'Built emergency fund and bought first home'
  }
];

export default function Connect() {
  const { toast } = useToast();

  const handleRequestMentorship = (mentorName: string) => {
    console.log(`Requesting mentorship from ${mentorName}`);
    toast({
      title: "Request Sent!",
      description: `Your mentorship request to ${mentorName} has been submitted.`,
    });
  };

  return (
    <div className="min-h-screen bg-background pb-20">
      <div className="bg-primary p-6">
        <h1 className="font-serif font-bold text-3xl text-primary-foreground">
          Connect
        </h1>
        <p className="text-primary-foreground/80 mt-2">
          Find mentors and learn from others
        </p>
      </div>

      <div className="p-6 space-y-6">
        <div>
          <h2 className="font-semibold text-lg mb-4">Available Mentors</h2>
          <div className="space-y-4">
            {mentors.map((mentor, index) => (
              <MentorCard
                key={index}
                {...mentor}
                onRequestMentorship={() => handleRequestMentorship(mentor.name)}
              />
            ))}
          </div>
        </div>

        <div>
          <h2 className="font-semibold text-lg mb-4">Success Stories</h2>
          <div className="space-y-3">
            {successStories.map((story, index) => (
              <Card key={index} className="p-4" data-testid={`card-story-${index}`}>
                <h3 className="font-semibold mb-2">{story.name}</h3>
                <p className="text-sm text-muted-foreground">{story.story}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
