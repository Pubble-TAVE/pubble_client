import checkIcon from '../../../assets/home/check.svg';

interface CheckboxProps {
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export default function Checkbox({ checked, onChange }: CheckboxProps) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label="할 일 완료"
      onClick={() => onChange(!checked)}
      className={`flex size-[20px] shrink-0 cursor-pointer items-center justify-center rounded-[12px] border ${
        checked ? 'border-[#A0EDEA] bg-[#A0EDEA]' : 'border-[#BABABA] bg-white'
      }`}
    >
      {checked && <img src={checkIcon} alt="" className="size-[14px]" />}
    </button>
  );
}
