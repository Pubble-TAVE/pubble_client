import CalendarTaskDot from './CalendarTaskDot';

type DayState = 'default' | 'today' | 'selected' | 'disabled';
type ProjectColor = 'blue' | 'pink' | 'yellow';

interface CalendarDayProps {
  day: number;
  state?: DayState;
  tasks?: ProjectColor[];
  onClick?: () => void;
}

const stateStyles = {
  default: 'bg-gray-white text-gray-black',
  today: 'border border-main-1 bg-main-4 text-gray-black',
  selected: 'bg-main-1 text-gray-black',
  disabled: 'bg-gray-white text-gray-3',
};

export default function CalendarDay({
  day,
  state = 'default',
  tasks = [],
  onClick,
}: CalendarDayProps) {
  const visibleTasks = state === 'disabled' ? [] : tasks.slice(0, 6);

  return (
    <button
      type="button"
      disabled={state === 'disabled'}
      aria-pressed={state === 'selected'}
      aria-current={state === 'today' ? 'date' : undefined}
      onClick={onClick}
      className={`flex size-[44px] shrink-0 flex-col items-center gap-[2px] rounded-[12px] pt-[8px] ${
        state === 'disabled' ? 'cursor-default' : 'cursor-pointer'
      } ${stateStyles[state]}`}
    >
      <span className="flex h-[20px] items-center justify-center text-[14px] leading-[24px] font-medium">
        {day}
      </span>

      {visibleTasks.length > 0 && (
        <div
          className={`flex items-center ${
            visibleTasks.length > 3 ? '-space-x-[2px]' : 'gap-[2px]'
          }`}
        >
          {visibleTasks.map((color, index) => (
            <CalendarTaskDot key={index} color={color} />
          ))}
        </div>
      )}
    </button>
  );
}
