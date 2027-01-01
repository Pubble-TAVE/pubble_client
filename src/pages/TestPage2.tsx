import { useId, useRef, useState, type ComponentProps } from 'react';
import heroImage from '@/assets/hero.png';
import CalendarIcon from '@/assets/icons/calendar.svg?react';
import CloseIcon from '@/assets/icons/close.svg?react';
import SettingsIcon from '@/assets/icons/settings.svg?react';
import AssigneeChip from '@/features/chat/components/AssigneeChip';
import Header from '@/app/layouts/Header/Header';
import MeetingSettingsModal from '@/features/chat/components/MeetingSettingsModal';
import NewAgendaModal from '@/features/chat/components/NewAgendaModal';
import NewTaskModal from '@/features/chat/components/NewTaskModal';
import NewMeetingModal from '@/features/home/components/NewMeetingModal';
import ProfileMenu, { type ProfileMenuUser } from '@/features/home/components/ProfileMenu';
import SettingsModal from '@/features/home/components/SettingsModal';
import PrototypeInputField from '@/features/onboarding/components/PrototypeInputField';
import Avatar from '@/shared/components/Avatar';
import Button from '@/shared/components/Button';
import IconButton from '@/shared/components/IconButton';
import InviteMembersField from '@/shared/components/InviteMembersField';
import Modal from '@/shared/components/Modal';
import Popover from '@/shared/components/Popover';
import ProfileImageModal from '@/shared/components/ProfileImageModal';
import { MAX_INVITE_MEMBER_COUNT } from '@/shared/utils/inviteMembers';
import { meetingMembers } from '@/mocks/meetingMembers';
import { notifications as mockNotifications } from '@/mocks/notifications';
import type { NewTask, TaskMember } from '@/features/chat/types';
import type { ProfileColor } from '@/shared/utils/profileColors';

const modalExamples = [
  {
    name: '기본 (480px)',
    title: '새 프로젝트',
    description: 'ESC를 누르거나 어두운 배경을 클릭하면 닫혀요.',
  },
  {
    name: 'closeOnBackdrop={false}',
    title: '계정 탈퇴',
    description: '배경을 클릭해도 닫히지 않아요. ESC나 버튼으로 닫아 주세요.',
    closeOnBackdrop: false,
  },
  {
    name: 'className="w-100"',
    title: '프로필 이미지 변경',
    description: '너비를 400px로 바꾸고, 열리면 입력칸에 바로 포커스가 가요.',
    className: 'w-100',
    autoFocusInput: true,
  },
  {
    name: '화면보다 긴 내용',
    title: '프로젝트 설정',
    description: '팝업이 화면보다 길면 배경 위에서 스크롤돼요.',
    paragraphCount: 40,
  },
];

interface ModalExampleProps {
  name: string;
  title: string;
  description: string;
  closeOnBackdrop?: boolean;
  className?: string;
  paragraphCount?: number;
  autoFocusInput?: boolean;
}

function ModalExample({
  name,
  title,
  description,
  paragraphCount = 0,
  autoFocusInput = false,
  ...modalProps
}: ModalExampleProps) {
  const titleId = useId();
  const [isOpen, setIsOpen] = useState(false);
  const [inputValue, setInputValue] = useState('');
  const close = () => setIsOpen(false);

  return (
    <li className="flex flex-col items-start gap-2">
      <span>{name}</span>
      <Button onClick={() => setIsOpen(true)}>{title}</Button>
      <Modal open={isOpen} onClose={close} titleId={titleId} {...modalProps}>
        <h2 id={titleId} className="text-heading-bold">
          {title}
        </h2>
        <p className="text-body3-regular text-gray-5 mt-3">{description}</p>
        <div className="mt-5">
          <PrototypeInputField
            label="이름"
            value={inputValue}
            onChange={setInputValue}
            placeholder="이름을 입력해 주세요"
            autoFocus={autoFocusInput}
          />
        </div>
        {Array.from({ length: paragraphCount }, (_, index) => (
          <p key={index} className="text-body3-regular mt-3">
            {index + 1}번째 설정
          </p>
        ))}
        <div className="mt-5 flex justify-end gap-2">
          <Button variant="secondary" onClick={close}>
            취소
          </Button>
          <Button onClick={close}>확인</Button>
        </div>
      </Modal>
    </li>
  );
}

function ProfilePopoverExample() {
  const titleId = useId();
  const anchorRef = useRef<HTMLButtonElement>(null);
  const [isPopoverOpen, setIsPopoverOpen] = useState(false);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const closePopover = () => setIsPopoverOpen(false);
  const closeModal = () => setIsModalOpen(false);

  return (
    <>
      <button
        ref={anchorRef}
        type="button"
        aria-label="프로필"
        aria-expanded={isPopoverOpen}
        onClick={() => setIsPopoverOpen((current) => !current)}
        className="cursor-pointer rounded-full"
      >
        <Avatar nickname="이민준" color="orange" />
      </button>
      <Popover
        open={isPopoverOpen}
        onClose={closePopover}
        anchorRef={anchorRef}
        className="flex flex-col gap-4"
      >
        <div className="flex items-center gap-3">
          <Avatar nickname="이민준" color="orange" />
          <div className="min-w-0 flex-1">
            <p className="text-body2-bold truncate">이민준</p>
            <p className="text-body3-regular text-gray-5 truncate">minjun@example.com</p>
          </div>
          <IconButton
            icon={CloseIcon}
            aria-label="닫기"
            onClick={closePopover}
            className="bg-gray-1"
          />
        </div>
        <Button
          variant="secondary"
          className="justify-start"
          onClick={() => {
            closePopover();
            setIsModalOpen(true);
          }}
        >
          이미지 변경
        </Button>
        <Button variant="secondary" className="justify-start" onClick={closePopover}>
          로그아웃
        </Button>
      </Popover>
      <Modal open={isModalOpen} onClose={closeModal} titleId={titleId} className="w-100">
        <h2 id={titleId} className="text-heading-bold">
          프로필 이미지 변경
        </h2>
        <p className="text-body3-regular text-gray-5 mt-3">
          닫으면 프로필 버튼으로 포커스가 돌아가요.
        </p>
        <div className="mt-5 flex justify-end">
          <Button onClick={closeModal}>확인</Button>
        </div>
      </Modal>
    </>
  );
}

function SettingsPopoverExample() {
  const anchorRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <IconButton
        ref={anchorRef}
        icon={SettingsIcon}
        aria-label="설정"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((current) => !current)}
      />
      <Popover open={isOpen} onClose={() => setIsOpen(false)} anchorRef={anchorRef}>
        <p className="text-body3-regular">안쪽을 스크롤해도 버튼을 따라가요.</p>
      </Popover>
    </>
  );
}

const inputExamples = [
  { name: '기본', label: '회의 이름', placeholder: '회의 이름 입력' },
  {
    name: '에러 문구',
    label: '투표 질문',
    placeholder: '예) 러쉬의 가장 큰 강점은 무엇인가?',
    errorMessage: '투표 질문을 입력해 주세요.',
  },
  {
    name: '도움말, maxLength 10',
    label: '이름',
    placeholder: '이름을 입력해 주세요',
    helperText: '최대 10자까지 입력할 수 있어요.',
    maxLength: 10,
  },
  { name: 'readOnly', label: '이메일', initialValue: 'minjun@example.com', readOnly: true },
  { name: '오른쪽 아이콘', label: '날짜', initialValue: '12월 15일(화)', rightIcon: CalendarIcon },
];

function InputFieldExample({
  name,
  initialValue = '',
  ...inputProps
}: { name: string; initialValue?: string; label: string } & Omit<
  ComponentProps<typeof PrototypeInputField>,
  'value' | 'onChange' | 'label'
>) {
  const [value, setValue] = useState(initialValue);

  return (
    <li className="flex flex-col gap-2">
      <h2>{name}</h2>
      <div className="bg-gray-white w-120 rounded-3xl p-6">
        <PrototypeInputField {...inputProps} value={value} onChange={setValue} />
      </div>
    </li>
  );
}

const inviteExamples: {
  name: string;
  emails: string[];
  errors?: Record<number, string>;
}[] = [
  { name: '1칸', emails: [''] },
  { name: '10칸', emails: Array.from({ length: MAX_INVITE_MEMBER_COUNT }, () => '') },
  {
    name: '에러 (형식 오류, 서버 errors)',
    emails: ['minjun@example.com', 'minjun@', 'member@example.com', 'guest@example.com'],
    errors: { 2: '이미 팀원이에요.', 3: '가입하지 않은 사용자예요.' },
  },
];

function InviteMembersExample({
  name,
  emails: initialEmails,
  errors: initialErrors = {},
}: (typeof inviteExamples)[number]) {
  const [emails, setEmails] = useState(initialEmails);
  const [errors, setErrors] = useState(initialErrors);

  const handleChange = (nextEmails: string[]) => {
    setErrors((current) =>
      Object.fromEntries(
        Object.entries(current).filter(([index]) => emails[+index] === nextEmails[+index]),
      ),
    );
    setEmails(nextEmails);
  };

  return (
    <li className="flex flex-col gap-2">
      <h2>{name}</h2>
      <div className="bg-gray-white w-120 rounded-3xl p-6">
        <InviteMembersField emails={emails} onChange={handleChange} errors={errors} />
      </div>
    </li>
  );
}

const assignees: { name: string; color: ProfileColor }[] = [
  { name: '강준호', color: 'purple' },
  { name: '김도윤', color: 'yellow' },
  { name: '김서연', color: 'red' },
  { name: '윤민지', color: 'pink' },
  { name: '이민준 (나)', color: 'orange' },
  { name: '정수빈', color: 'blue' },
  { name: '최현우', color: 'green' },
  { name: '한유진', color: 'main' },
];

function AssigneeChipExample() {
  const [selectedNames, setSelectedNames] = useState(['김서연']);

  const toggle = (name: string) =>
    setSelectedNames((current) =>
      current.includes(name) ? current.filter((item) => item !== name) : [...current, name],
    );

  return (
    <div className="bg-gray-white w-120 rounded-3xl p-6">
      <ul className="flex flex-wrap gap-2">
        {assignees.map(({ name, color }) => (
          <li key={name} className="flex max-w-full">
            <AssigneeChip
              name={name}
              color={color}
              selected={selectedNames.includes(name)}
              onToggle={() => toggle(name)}
            />
          </li>
        ))}
      </ul>
      <p className="text-caption1-regular text-gray-5 mt-4">{selectedNames.length}명 선택</p>
    </div>
  );
}

const profileImageExamples = [
  { name: 'user', buttonLabel: '개인 프로필', target: 'user', initialColor: 'orange' },
  { name: 'meeting', buttonLabel: '회의 프로필', target: 'meeting', initialColor: 'blue' },
  {
    name: 'user, initialImageUrl 있음',
    buttonLabel: '이미지가 있는 프로필',
    target: 'user',
    initialColor: 'green',
    initialImageUrl: heroImage,
  },
] as const;

function ProfileImageExample({
  name,
  buttonLabel,
  ...modalProps
}: (typeof profileImageExamples)[number]) {
  const [isOpen, setIsOpen] = useState(false);
  const [result, setResult] = useState('');
  const close = () => setIsOpen(false);

  return (
    <li className="flex flex-col items-start gap-2">
      <span>{name}</span>
      <Button onClick={() => setIsOpen(true)}>{buttonLabel}</Button>
      <span>{result}</span>
      <ProfileImageModal
        {...modalProps}
        name="이민준"
        open={isOpen}
        onClose={close}
        onSave={({ color, file }) => {
          setResult(`저장: ${color}, ${file?.name ?? '이미지 없음'}`);
          close();
        }}
      />
    </li>
  );
}

function ProfileMenuExample() {
  const anchorRef = useRef<HTMLButtonElement>(null);
  const [isOpen, setIsOpen] = useState(false);
  const [result, setResult] = useState('');
  const [user, setUser] = useState<ProfileMenuUser>({
    nickname: '이민준',
    email: 'minjun@example.com',
    color: 'orange',
  });

  return (
    <div className="flex items-center justify-end gap-4">
      <span>{result}</span>
      <button
        ref={anchorRef}
        type="button"
        aria-label="프로필 메뉴"
        aria-haspopup="dialog"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((current) => !current)}
        className="flex cursor-pointer rounded-full"
      >
        <Avatar nickname={user.nickname} color={user.color} />
      </button>
      <ProfileMenu
        open={isOpen}
        onClose={() => setIsOpen(false)}
        anchorRef={anchorRef}
        user={user}
        onLogout={() => setResult('로그아웃')}
        onSaveProfileImage={({ color, file }) => {
          setUser((current) => ({ ...current, color }));
          setResult(`저장: ${color}, ${file?.name ?? '이미지 없음'}`);
        }}
      />
    </div>
  );
}

function SettingsModalExample() {
  const [isOpen, setIsOpen] = useState(false);
  const [name, setName] = useState('이민준');
  const [notifications, setNotifications] = useState({
    pc: true,
    deadline: true,
    participation: true,
  });
  const [result, setResult] = useState('');

  return (
    <div className="flex flex-col items-start gap-2">
      <Button onClick={() => setIsOpen(true)}>설정 열기</Button>
      <span>{result}</span>
      <SettingsModal
        open={isOpen}
        onClose={() => setIsOpen(false)}
        user={{ name, email: 'minjun@example.com' }}
        notifications={notifications}
        onSave={(value) => {
          setName(value.name);
          setNotifications(value.notifications);
          setResult(`저장: ${JSON.stringify(value)}`);
        }}
        onWithdraw={() => setResult('탈퇴')}
      />
    </div>
  );
}

const serverEmailErrors: Record<string, string> = {
  'guest@example.com': '가입하지 않은 사용자예요.',
  'member@example.com': '이미 팀원이에요.',
};

function getServerEmailErrors(emails: string[]): Record<number, string> {
  return Object.fromEntries(
    emails.flatMap((email, index) =>
      email in serverEmailErrors ? [[index, serverEmailErrors[email]]] : [],
    ),
  );
}

function NewMeetingModalExample() {
  const [isOpen, setIsOpen] = useState(false);
  const [errors, setErrors] = useState<Record<number, string>>({});
  const [result, setResult] = useState('');

  return (
    <div className="flex flex-col items-start gap-2">
      <p>guest@example.com, member@example.com을 넣고 생성하면 서버 에러를 볼 수 있어요.</p>
      <Button onClick={() => setIsOpen(true)}>새 회의 열기</Button>
      <span>{result}</span>
      <NewMeetingModal
        open={isOpen}
        onClose={() => setIsOpen(false)}
        errors={errors}
        onCreate={(value) => {
          const nextErrors = getServerEmailErrors(value.emails);
          setErrors(nextErrors);
          if (Object.keys(nextErrors).length > 0) return;
          setResult(`생성: ${JSON.stringify(value)}`);
          setIsOpen(false);
        }}
      />
    </div>
  );
}

function MeetingSettingsExample({ label, isAdmin }: { label: string; isAdmin: boolean }) {
  const [isOpen, setIsOpen] = useState(false);
  const [members, setMembers] = useState(meetingMembers);
  const [inviteErrors, setInviteErrors] = useState<Record<number, string>>({});
  const [result, setResult] = useState('');

  return (
    <li className="flex flex-col items-start gap-2">
      <Button onClick={() => setIsOpen(true)}>{label}</Button>
      <span>{result}</span>
      <MeetingSettingsModal
        open={isOpen}
        onClose={() => setIsOpen(false)}
        meeting={{
          name: '러쉬 브랜드 리서치',
          color: 'blue',
          inviteCode: 'PBL-2026',
          inviteLink: 'https://example.com/invite/PBL-2026',
        }}
        members={members}
        currentUserId={2}
        isAdmin={isAdmin}
        notifications={{ meeting: true, deadline: true }}
        inviteErrors={inviteErrors}
        onInvite={(emails) => {
          const nextErrors = getServerEmailErrors(emails);
          setInviteErrors(nextErrors);
          if (Object.keys(nextErrors).length > 0) return false;
          setResult(`초대: ${emails.join(', ')}`);
          return true;
        }}
        onRemoveMember={(memberId) =>
          setMembers((current) => current.filter(({ id }) => id !== memberId))
        }
        onSave={({ imageFile, ...value }) =>
          setResult(`저장: ${JSON.stringify({ ...value, imageFile: imageFile?.name })}`)
        }
      />
    </li>
  );
}

function NewAgendaModalExample() {
  const [isOpen, setIsOpen] = useState(false);
  const [topics, setTopics] = useState<string[]>([]);

  return (
    <div className="flex flex-col items-start gap-2">
      <Button onClick={() => setIsOpen(true)}>새 안건 열기</Button>
      <ul>
        {topics.map((topic, index) => (
          <li key={index}>{topic}</li>
        ))}
      </ul>
      <NewAgendaModal
        open={isOpen}
        onClose={() => setIsOpen(false)}
        onCreate={(topic) => {
          setTopics((current) => [...current, topic]);
          setIsOpen(false);
        }}
      />
    </div>
  );
}

const taskMembers: TaskMember[] = [
  { id: 8, name: '강준호', color: 'purple' },
  { id: 4, name: '김도윤', color: 'yellow' },
  { id: 1, name: '김서연', color: 'red' },
  { id: 3, name: '박지우', color: 'main' },
  { id: 9, name: '윤민지', color: 'pink' },
  { id: 2, name: '이민준 (나)', color: 'orange' },
  { id: 6, name: '정수빈', color: 'blue' },
  { id: 5, name: '최현우', color: 'green' },
  { id: 7, name: '한유진', color: 'purple' },
];

function NewTaskModalExample() {
  const [isOpen, setIsOpen] = useState(false);
  const [tasks, setTasks] = useState<NewTask[]>([]);

  return (
    <div className="flex flex-col items-start gap-2">
      <Button onClick={() => setIsOpen(true)}>새 할 일 열기</Button>
      <ul>
        {tasks.map((task, index) => (
          <li key={index}>{JSON.stringify(task)}</li>
        ))}
      </ul>
      <NewTaskModal
        open={isOpen}
        onClose={() => setIsOpen(false)}
        members={taskMembers}
        onCreate={(task) => {
          setTasks((current) => [...current, task]);
          setIsOpen(false);
        }}
      />
    </div>
  );
}

const notificationExamples = [
  { name: '알림 있음', notifications: mockNotifications },
  { name: '알림 없음', notifications: [] },
];

function NotificationPanelExample({
  name,
  notifications: initialNotifications,
}: (typeof notificationExamples)[number]) {
  const [notifications, setNotifications] = useState(initialNotifications);
  const [result, setResult] = useState('');

  return (
    <li className="flex flex-col gap-2">
      <h2>{name}</h2>
      <div className="bg-gray-1 text-gray-black min-h-180 p-10">
        <Header
          user={{ nickname: '이민준', email: 'minjun@example.com', color: 'orange' }}
          notifications={notifications}
          onReadNotification={(id) => {
            setResult(`읽음: ${id}`);
            setNotifications((current) =>
              current.map((item) => (item.id === id ? { ...item, isRead: true } : item)),
            );
          }}
        />
        <p>{result}</p>
      </div>
    </li>
  );
}

export default function TestPage2() {
  return (
    <main className="bg-gray-black text-gray-white min-h-screen p-8">
      <section className="mb-16">
        <h1 className="mb-4">Modal</h1>
        <ul className="flex flex-wrap gap-8">
          {modalExamples.map((example) => (
            <ModalExample key={example.name} {...example} />
          ))}
        </ul>
      </section>
      <section className="mb-16">
        <h1 className="mb-4">Popover</h1>
        <h2 className="mb-4">프로필 (페이지 스크롤, 팝업 연결)</h2>
        <div className="mb-8 flex justify-end">
          <ProfilePopoverExample />
        </div>
        <h2 className="mb-4">스크롤되는 영역 안의 버튼</h2>
        <div className="border-gray-5 h-60 overflow-y-auto rounded-xl border p-4">
          <div className="flex h-200 items-start justify-center pt-20">
            <SettingsPopoverExample />
          </div>
        </div>
      </section>
      <section className="mb-16">
        <h1 className="mb-4">PrototypeInputField</h1>
        <ul className="flex flex-wrap items-start gap-8">
          {inputExamples.map((example) => (
            <InputFieldExample key={example.name} {...example} />
          ))}
        </ul>
      </section>
      <section className="mb-16">
        <h1 className="mb-4">InviteMembersField</h1>
        <ul className="flex flex-wrap items-start gap-8">
          {inviteExamples.map((example) => (
            <InviteMembersExample key={example.name} {...example} />
          ))}
        </ul>
      </section>
      <section className="mb-16">
        <h1 className="mb-4">AssigneeChip</h1>
        <AssigneeChipExample />
      </section>
      <section className="mb-16">
        <h1 className="mb-4">ProfileImageModal</h1>
        <ul className="flex flex-wrap gap-8">
          {profileImageExamples.map((example) => (
            <ProfileImageExample key={example.name} {...example} />
          ))}
        </ul>
      </section>
      <section className="mb-16">
        <h1 className="mb-4">Header 프로필 메뉴</h1>
        <ul className="mb-4 list-inside list-disc">
          <li>프로필을 누르면 열리고, 다시 누르면 닫혀요.</li>
          <li>바깥을 클릭하면 닫혀요.</li>
          <li>ESC를 누르면 닫혀요.</li>
        </ul>
        <div className="bg-gray-1 text-gray-black min-h-80 p-10">
          <Header user={{ nickname: '이민준', email: 'minjun@example.com', color: 'orange' }} />
        </div>
      </section>
      <section className="mb-16">
        <h1 className="mb-4">ProfileMenu</h1>
        <ProfileMenuExample />
      </section>
      <section className="mb-16">
        <h1 className="mb-4">SettingsModal, WithdrawConfirmModal</h1>
        <SettingsModalExample />
      </section>
      <section className="mb-16">
        <h1 className="mb-4">NewMeetingModal</h1>
        <NewMeetingModalExample />
      </section>
      <section className="mb-16">
        <h1 className="mb-4">MeetingSettingsModal</h1>
        <ul className="flex flex-wrap gap-8">
          <MeetingSettingsExample label="회의 설정 (관리자)" isAdmin />
          <MeetingSettingsExample label="회의 설정 (일반 팀원)" isAdmin={false} />
        </ul>
      </section>
      <section className="mb-16">
        <h1 className="mb-4">NewAgendaModal</h1>
        <NewAgendaModalExample />
      </section>
      <section className="mb-16">
        <h1 className="mb-4">NewTaskModal</h1>
        <NewTaskModalExample />
      </section>
      <section className="mb-16">
        <h1 className="mb-4">NotificationPanel</h1>
        <ul className="flex flex-col gap-8">
          {notificationExamples.map((example) => (
            <NotificationPanelExample key={example.name} {...example} />
          ))}
        </ul>
      </section>
      <div className="h-screen" />
    </main>
  );
}
