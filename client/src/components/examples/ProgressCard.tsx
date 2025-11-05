import { ProgressCard } from '../ProgressCard';

export default function ProgressCardExample() {
  return (
    <div className="max-w-md">
      <ProgressCard goal={50000} achieved={15500} />
    </div>
  );
}
