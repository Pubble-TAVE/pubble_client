import { useEffect, useRef, useState } from 'react';
import PrototypeInputField from '@/features/onboarding/components/PrototypeInputField';
import Button from '@/shared/components/Button';
import { isValidEmail, MAX_INVITE_MEMBER_COUNT } from '@/shared/utils/inviteMembers';

interface InviteMembersFieldProps {
  emails: string[];
  onChange: (emails: string[]) => void;
  errors?: Record<number, string | undefined>;
}

function hasFormatError(email: string) {
  return email.trim() !== '' && !isValidEmail(email);
}

export default function InviteMembersField({ emails, onChange, errors }: InviteMembersFieldProps) {
  const listRef = useRef<HTMLUListElement>(null);
  const shouldFocusLastRef = useRef(false);
  const [typingIndex, setTypingIndex] = useState<number | null>(null);
  const fields = emails.length > 0 ? emails : [''];

  useEffect(() => {
    if (!shouldFocusLastRef.current) return;
    shouldFocusLastRef.current = false;
    listRef.current?.querySelector<HTMLInputElement>('li:last-child input')?.focus();
  }, [fields.length]);

  const handleEmailChange = (index: number, value: string) => {
    if (!hasFormatError(fields[index])) setTypingIndex(index);
    onChange(fields.map((email, fieldIndex) => (fieldIndex === index ? value : email)));
  };

  const handleAdd = () => {
    shouldFocusLastRef.current = true;
    onChange([...fields, '']);
  };

  return (
    <div className="flex w-full flex-col items-start gap-2">
      <ul
        ref={listRef}
        className="custom-scrollbar -mr-2 flex max-h-121 [scrollbar-gutter:stable] flex-col gap-2 self-stretch overflow-y-auto overscroll-contain pr-1"
      >
        {fields.map((email, index) => {
          const error =
            index !== typingIndex && hasFormatError(email)
              ? '이메일 형식을 확인해 주세요.'
              : errors?.[index];

          return (
            <li key={index} onBlur={() => setTypingIndex(null)}>
              <PrototypeInputField
                type="email"
                value={email}
                onChange={(value) => handleEmailChange(index, value)}
                placeholder="name@example.com"
                ariaLabel={`팀원 이메일 ${index + 1}`}
                errorMessage={error}
              />
            </li>
          );
        })}
      </ul>
      {fields.length < MAX_INVITE_MEMBER_COUNT && (
        <Button
          variant="secondary"
          onMouseDown={(event) => event.preventDefault()}
          onClick={handleAdd}
        >
          + 팀원 추가
        </Button>
      )}
    </div>
  );
}
