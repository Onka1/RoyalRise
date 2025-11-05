import { AfricanPattern } from '../AfricanPattern';

export default function AfricanPatternExample() {
  return (
    <div className="h-64 bg-primary relative rounded-lg overflow-hidden">
      <AfricanPattern />
      <div className="relative z-10 flex items-center justify-center h-full">
        <p className="text-primary-foreground text-lg">African Pattern Background</p>
      </div>
    </div>
  );
}
