import dotBlue from '../../../assets/home/dot-blue.svg';
import dotPink from '../../../assets/home/dot-pink.svg';
import dotYellow from '../../../assets/home/dot-yellow.svg';

type ProjectColor = 'blue' | 'pink' | 'yellow';

interface CalendarTaskDotProps {
  color: ProjectColor;
}

const dotImages = {
  blue: dotBlue,
  pink: dotPink,
  yellow: dotYellow,
};

export default function CalendarTaskDot({ color }: CalendarTaskDotProps) {
  return (
    <span className="relative inline-block size-[6px] shrink-0">
      <img src={dotImages[color]} alt="" className="absolute -top-px -left-px max-w-none" />
    </span>
  );
}
