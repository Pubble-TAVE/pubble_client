import { useNavigate } from 'react-router-dom';
import ChevronLeftIcon from '@/assets/icons/chevron-left.svg?react';
import Button from '@/components/common/Button';

export default function ChatBackButton() {
  const navigate = useNavigate();

  return (
    <Button variant="secondary" aria-label="홈으로 나가기" onClick={() => navigate('/')}>
      <ChevronLeftIcon aria-hidden="true" />
    </Button>
  );
}
