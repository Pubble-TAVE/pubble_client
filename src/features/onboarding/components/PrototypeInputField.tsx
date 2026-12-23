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
    ? 'border-main-1 bg-gray-white'
    : value
      ? 'border-gray-1 bg-gray-white'
      : 'border-transparent bg-gray-1';

  return (
    <input
      type={type}
      value={value}
      placeholder={placeholder}
      aria-label={ariaLabel}
      onChange={(event) => onChange(event.target.value)}
      onFocus={() => setIsFocused(true)}
      onBlur={() => setIsFocused(false)}
      className={`text-gray-black placeholder:text-gray-4 min-h-[44px] w-full max-w-[430px] rounded-[12px] border p-[12px] text-[14px] leading-[24px] font-normal outline-none ${stateClass}`}
    />
  );
}
