import { useState } from 'react';
import heroImage from '@/assets/hero.png';
import BellIcon from '@/assets/icons/bell.svg?react';
import SettingsIcon from '@/assets/icons/settings.svg?react';
import Button from '@/components/common/Button';
import Avatar, { type AvatarColor } from '@/components/common/Avatar';
import Toggle from '@/components/common/Toggle';
import IconButton, { type IconButtonProps } from '@/components/common/IconButton';
import Header from '@/components/layout/Header/Header';
import HeaderSearch from '@/components/layout/Header/HeaderSearch';
import SearchResultItem, { type SearchResult } from '@/components/layout/Header/SearchResultItem';

const icons = [
  { name: 'settings', label: '설정', icon: SettingsIcon },
  { name: 'bell', label: '알림', icon: BellIcon },
];

const states: { name: string; props: Pick<IconButtonProps, 'variant' | 'disabled'> }[] = [
  { name: 'default', props: { variant: 'default' } },
  { name: 'hover', props: { variant: 'hover' } },
  { name: 'active', props: { variant: 'active' } },
  { name: 'disabled', props: { disabled: true } },
];

const avatarColors: AvatarColor[] = ['main', 'blue', 'pink', 'yellow', 'green', 'orange', 'purple'];

const avatarNicknames = [
  '나',
  '김지후',
  'Alex',
  '아주아주긴닉네임입니다',
  '  앞뒤공백  ',
  '지후🐶',
  '👨‍👩‍👧',
  '🇰🇷',
];

const buttonStates = [
  { variant: 'primary', label: '새 프로젝트', states: ['default', 'hover', 'disabled'] },
  { variant: 'secondary', label: '취소', states: ['default', 'hover', 'pressed', 'disabled'] },
] as const;

const fixedStateClasses: Record<string, string> = {
  hover: 'bg-main-4',
  pressed: 'bg-main-1',
};

const resultStates = ['default', 'hover'] as const;

export default function TestPage() {
  const [selected, setSelected] = useState<SearchResult | null>(null);
  const [isNotificationOn, setIsNotificationOn] = useState(true);
  const [isPublic, setIsPublic] = useState(false);

  return (
    <main className="bg-gray-black text-gray-white min-h-screen p-8">
      <section className="mb-16">
        <h1 className="mb-4">Button</h1>
        {buttonStates.map(({ variant, label, states }) => (
          <div key={variant} className="mb-8">
            <h2 className="mb-4">{variant}</h2>
            <ul className="flex flex-wrap gap-8">
              {states.map((state) => (
                <li key={state} className="flex flex-col items-center gap-2">
                  <Button
                    variant={variant}
                    disabled={state === 'disabled'}
                    className={fixedStateClasses[state]}
                  >
                    {label}
                  </Button>
                  <span>{state in fixedStateClasses ? `${state} (고정)` : state}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>
      <section className="mb-16">
        <h1 className="mb-4">Toggle</h1>
        <ul className="flex flex-col gap-4">
          <li className="flex items-center gap-3">
            <Toggle
              checked={isNotificationOn}
              onChange={setIsNotificationOn}
              aria-label="알림 받기"
            />
            <span>알림 받기: {isNotificationOn ? '켜짐' : '꺼짐'}</span>
          </li>
          <li className="flex items-center gap-3">
            <Toggle checked={isPublic} onChange={setIsPublic} aria-label="프로젝트 공개" />
            <span>프로젝트 공개: {isPublic ? '켜짐' : '꺼짐'}</span>
          </li>
          <li className="flex items-center gap-3">
            <Toggle checked onChange={() => {}} disabled aria-label="비활성 켜짐" />
            <Toggle checked={false} onChange={() => {}} disabled aria-label="비활성 꺼짐" />
            <span>disabled (켜짐 / 꺼짐)</span>
          </li>
        </ul>
      </section>
      <section className="mb-16">
        <h1 className="mb-4">Header</h1>
        <div className="bg-gray-1 min-h-80 p-10">
          <Header user={{ nickname: '김준', color: 'orange' }} hasUnreadNotification />
        </div>
      </section>
      <section className="mb-16">
        <h1 className="mb-4">Avatar</h1>
        <h2 className="mb-4">이미지 있음 / 로드 실패</h2>
        <ul className="mb-8 flex flex-wrap gap-8">
          <li className="flex flex-col items-center gap-2">
            <Avatar nickname="김지후" imageUrl={heroImage} />
            <span>이미지 있음</span>
          </li>
          <li className="flex flex-col items-center gap-2">
            <Avatar nickname="김지후" imageUrl="/not-found.png" color="blue" />
            <span>로드 실패</span>
          </li>
        </ul>
        <h2 className="mb-4">이미지 없음 (색상)</h2>
        <ul className="mb-8 flex flex-wrap gap-8">
          {avatarColors.map((color) => (
            <li key={color} className="flex flex-col items-center gap-2">
              <Avatar nickname="김지후" color={color} />
              <span>{color}</span>
            </li>
          ))}
        </ul>
        <h2 className="mb-4">닉네임</h2>
        <ul className="flex flex-wrap gap-8">
          {avatarNicknames.map((nickname) => (
            <li key={nickname} className="flex flex-col items-center gap-2">
              <Avatar nickname={nickname} />
              <span className="whitespace-pre">"{nickname}"</span>
            </li>
          ))}
        </ul>
      </section>
      <section className="mb-16">
        <h1 className="mb-4">SearchResultItem</h1>
        <div className="flex flex-wrap gap-8">
          {resultStates.map((state) => (
            <div key={state} className="flex w-81.25 flex-col gap-2">
              <ul role="listbox" aria-label={state}>
                <SearchResultItem
                  id={1}
                  title="러쉬 브랜드 소비자 인식 분석"
                  category="프로젝트"
                  state={state}
                />
              </ul>
              <span>{state}</span>
            </div>
          ))}
        </div>
      </section>
      <section className="mb-16 min-h-130">
        <h1 className="mb-4">HeaderSearch</h1>
        <p className="mb-4">
          선택한 항목: {selected ? `${selected.title} (${selected.category})` : '없음'}
        </p>
        <HeaderSearch
          placeholder="프로젝트, 일정 검색"
          defaultQuery="러쉬"
          onSelect={setSelected}
        />
      </section>
      <h1>IconButton</h1>
      {icons.map(({ name, label, icon }) =>
        [false, true].map((hasBadge) => (
          <section key={`${name}-${hasBadge}`} className="mt-8">
            <h2>
              {name} / {hasBadge ? '뱃지 있음' : '뱃지 없음'}
            </h2>
            <ul className="mt-4 flex flex-wrap gap-8">
              {states.map((state) => (
                <li key={state.name} className="flex w-20 flex-col items-center gap-2">
                  <IconButton icon={icon} aria-label={label} hasBadge={hasBadge} {...state.props} />
                  <span>{state.name}</span>
                </li>
              ))}
            </ul>
          </section>
        )),
      )}
    </main>
  );
}
