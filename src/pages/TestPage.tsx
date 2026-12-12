import BellIcon from '@/assets/icons/bell.svg?react';
import SettingsIcon from '@/assets/icons/settings.svg?react';
import IconButton, { type IconButtonProps } from '@/components/common/IconButton';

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

export default function TestPage() {
  return (
    <main className="bg-gray-black text-gray-white min-h-screen p-8">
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
