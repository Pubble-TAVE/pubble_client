import Checkbox from './Checkbox';
import CalendarTaskDot from './CalendarTaskDot';

interface TaskRowProps {
  title: string;
  detail: string;
  checked: boolean;
  color?: 'blue' | 'pink' | 'yellow';
  onChange: (checked: boolean) => void;
}

export default function TaskRow({
  title,
  detail,
  checked,
  color = 'blue',
  onChange,
}: TaskRowProps) {
  return (
    <div
      className={`shadow-card flex w-full shrink-0 items-center gap-[12px] rounded-[12px] px-[16px] py-[12px] ${
        checked ? 'bg-gray-1 border border-transparent' : 'border-gray-1 bg-gray-white border'
      }`}
    >
      <Checkbox checked={checked} onChange={onChange} />

      <button
        type="button"
        onClick={() => onChange(!checked)}
        className="min-w-0 flex-1 cursor-pointer text-left"
      >
        <p
          className={`text-[14px] leading-[24px] font-bold break-words ${
            checked ? 'text-gray-4' : 'text-gray-black'
          }`}
        >
          {title}
        </p>

        <div className="flex items-center gap-[4px]">
          <CalendarTaskDot color={color} />

          <p
            className={`min-w-0 text-[12px] leading-[18px] break-words ${
              checked ? 'text-gray-4' : 'text-gray-5'
            }`}
          >
            {detail}
          </p>
        </div>
      </button>
    </div>
  );
}
