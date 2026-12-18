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
      className={`flex w-full shrink-0 items-center gap-[12px] rounded-[12px] px-[16px] py-[12px] shadow-[0_2px_8px_#1010100D] ${
        checked ? 'border border-transparent bg-[#F6F6F6]' : 'border border-[#F6F6F6] bg-white'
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
            checked ? 'text-[#888787]' : 'text-[#101010]'
          }`}
        >
          {title}
        </p>

        <div className="flex items-center gap-[4px]">
          <CalendarTaskDot color={color} />

          <p
            className={`min-w-0 text-[12px] leading-[18px] break-words ${
              checked ? 'text-[#888787]' : 'text-[#595959]'
            }`}
          >
            {detail}
          </p>
        </div>
      </button>
    </div>
  );
}
