import { useId, useState, type ComponentType, type Ref, type SVGProps } from 'react';

interface PrototypeInputFieldBaseProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  type?: 'text' | 'email';
  errorMessage?: string;
  helperText?: string;
  maxLength?: number;
  readOnly?: boolean;
  rightIcon?: ComponentType<SVGProps<SVGSVGElement>>;
  autoFocus?: boolean;
  ref?: Ref<HTMLInputElement>;
}

type PrototypeInputFieldProps = PrototypeInputFieldBaseProps &
  ({ label: string; ariaLabel?: string } | { label?: undefined; ariaLabel: string });

export default function PrototypeInputField({
  value,
  onChange,
  placeholder = '',
  type = 'text',
  label,
  ariaLabel,
  errorMessage,
  helperText,
  maxLength,
  readOnly = false,
  rightIcon: RightIcon,
  autoFocus = false,
  ref,
}: PrototypeInputFieldProps) {
  const inputId = useId();
  const messageId = useId();
  const [isFocused, setIsFocused] = useState(false);
  const message = errorMessage || helperText;

  const stateClass = isFocused
    ? 'border-main-1 bg-gray-white'
    : value
      ? 'border-gray-1 bg-gray-white'
      : 'border-transparent bg-gray-1';
  const readOnlyClass = isFocused ? 'border-main-1 bg-gray-1' : 'border-transparent bg-gray-1';
  const errorClass = value || isFocused ? 'bg-gray-white' : 'bg-gray-1';
  const fieldClass = errorMessage
    ? `border-active-wrong ${readOnly ? 'bg-gray-1' : errorClass}`
    : readOnly
      ? readOnlyClass
      : stateClass;

  return (
    <div className="w-full max-w-107.5">
      {label && (
        <label htmlFor={inputId} className="text-body3-bold text-gray-black mb-2 block">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          ref={ref}
          id={inputId}
          type={type}
          value={value}
          placeholder={placeholder}
          maxLength={maxLength}
          readOnly={readOnly}
          autoFocus={autoFocus}
          aria-label={ariaLabel}
          aria-invalid={errorMessage ? true : undefined}
          aria-describedby={message ? messageId : undefined}
          onChange={(event) => onChange(event.target.value)}
          onFocus={() => setIsFocused(true)}
          onBlur={() => setIsFocused(false)}
          className={`text-gray-black placeholder:text-gray-4 block min-h-[44px] w-full max-w-[430px] rounded-[12px] border p-[12px] text-[14px] leading-[24px] font-normal outline-none ${RightIcon ? 'pr-9' : ''} ${fieldClass}`}
        />
        {RightIcon && (
          <RightIcon
            aria-hidden="true"
            className="text-gray-5 pointer-events-none absolute top-1/2 right-3 size-4 -translate-y-1/2"
          />
        )}
      </div>
      {message && (
        <p
          key={errorMessage ? 'error' : 'helper'}
          id={messageId}
          role={errorMessage ? 'alert' : undefined}
          className={`text-caption1-regular mt-1 ${errorMessage ? 'text-active-wrong' : 'text-gray-5'}`}
        >
          {message}
        </p>
      )}
    </div>
  );
}
