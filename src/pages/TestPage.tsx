import { useState } from 'react';
import BellIcon from '@/assets/icons/bell.svg?react';
import SettingsIcon from '@/assets/icons/settings.svg?react';
import IconButton, { type IconButtonProps } from '@/components/common/IconButton';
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

const resultStates = ['default', 'hover'] as const;

export default function TestPage() {
  const [selected, setSelected] = useState<SearchResult | null>(null);

  return (
    <main className="bg-gray-black text-gray-white min-h-screen p-8">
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
