import { useState } from 'react';

interface PrototypeInputFieldProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: 'text' | 'email';
  ariaLabel: string;
}

export default function PrototypeInputField({
  value,
  onChange,
  placeholder = '',
  type = 'text',
  ariaLabel,
}: PrototypeInputFieldProps) {
  const [isFocused, setIsFocused] = useState(false);

  const stateClass = isFocused
    ? 'border-[#A0EDEA] bg-white'
    : value
      ? 'border-[#F6F6F6] bg-white'
      : 'border-transparent bg-[#F6F6F6]';

  return (
    <input
      type={type}
      value={value}
      placeholder={placeholder}
      aria-label={ariaLabel}
      onChange={(event) => onChange(event.target.value)}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      className={`min-h-[44px] w-full max-w-[430px] rounded-[12px] border p-[12px] text-[14px] leading-[24px] font-normal text-[#101010] outline-none placeholder:text-[#888787] ${stateClass}`}
    />
  );
}
