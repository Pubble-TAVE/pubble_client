import { useState } from 'react';
import { isValidEmail } from '@/shared/utils/inviteMembers';

export function useInviteEmails(errors?: Record<number, string | undefined>) {
  const [emails, setEmails] = useState(['']);
  const [submittedFields, setSubmittedFields] = useState<(number | null)[]>([]);

  const filledFields = emails.flatMap((email, index) => (email.trim() ? [index] : []));
  const fieldErrors = Object.fromEntries(
    submittedFields.flatMap((fieldIndex, emailIndex) =>
      fieldIndex === null ? [] : [[fieldIndex, errors?.[emailIndex]]],
    ),
  );

  const changeEmails = (nextEmails: string[]) => {
    setSubmittedFields((current) =>
      current.map((fieldIndex) =>
        fieldIndex !== null && emails[fieldIndex] === nextEmails[fieldIndex] ? fieldIndex : null,
      ),
    );
    setEmails(nextEmails);
  };

  const submitEmails = () => {
    setSubmittedFields(filledFields);
    return filledFields.map((fieldIndex) => emails[fieldIndex].trim());
  };

  return {
    emails,
    fieldErrors,
    hasEmails: filledFields.length > 0,
    isValid: filledFields.every((fieldIndex) => isValidEmail(emails[fieldIndex])),
    changeEmails,
    submitEmails,
  };
}
