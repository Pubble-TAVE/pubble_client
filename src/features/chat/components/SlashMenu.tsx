import ArrowKeysIcon from '@/assets/icons/arrow-keys.svg?react';
import type { SlashCommand } from '@/features/chat/utils/slashCommands';
import { cn } from '@/shared/utils/cn';

interface SlashMenuProps {
  id: string;
  commands: SlashCommand[];
  activeIndex: number;
  getOptionId: (command: SlashCommand) => string;
  onActiveChange: (index: number) => void;
  onSelect: (command: SlashCommand) => void;
}

const groups = ['첨부', '회의'] as const;

export default function SlashMenu({
  id,
  commands,
  activeIndex,
  getOptionId,
  onActiveChange,
  onSelect,
}: SlashMenuProps) {
  return (
    <div
      onMouseDown={(event) => event.preventDefault()}
      className="border-gray-1 bg-gray-white shadow-menu absolute bottom-full -left-px z-10 mb-2.25 w-85 max-w-full rounded-2xl border p-2"
    >
      {commands.length > 0 ? (
        <div id={id} role="listbox" aria-label="명령어">
          {groups
            .filter((group) => commands.some((command) => command.group === group))
            .map((group) => (
              <div key={group} role="group" aria-label={group}>
                <p aria-hidden="true" className="text-caption2-bold text-gray-4 px-3 pt-2 pb-1">
                  {group}
                </p>
                {commands.map((command, index) => {
                  if (command.group !== group) return null;
                  const { icon: Icon, title, description, keyword } = command;
                  return (
                    <div
                      key={command.id}
                      id={getOptionId(command)}
                      role="option"
                      aria-selected={index === activeIndex}
                      onMouseMove={() => onActiveChange(index)}
                      onClick={() => onSelect(command)}
                      className={cn(
                        'flex cursor-pointer items-center gap-3 rounded-xl px-3 py-2',
                        index === activeIndex && 'bg-main-4',
                      )}
                    >
                      <span className="bg-gray-1 text-gray-black flex size-7.5 shrink-0 items-center justify-center rounded-xl">
                        <Icon aria-hidden="true" />
                      </span>
                      <span className="flex min-w-0 flex-1 flex-col">
                        <span className="text-body3-medium text-gray-black truncate">{title}</span>
                        <span className="text-caption1-regular text-gray-4 truncate">
                          {description}
                        </span>
                      </span>
                      <span className="text-caption2-medium text-gray-3 shrink-0">/{keyword}</span>
                    </div>
                  );
                })}
              </div>
            ))}
        </div>
      ) : (
        <p role="status" className="text-body3-regular text-gray-4 px-3 py-2">
          일치하는 명령어가 없어요.
        </p>
      )}
      <div
        aria-hidden="true"
        className="border-gray-1 text-caption2-medium text-gray-4 flex gap-3 border-t px-3 pt-2 pb-1"
      >
        <span className="flex gap-0.75">
          <ArrowKeysIcon />
          이동
        </span>
        <span>Enter 선택</span>
        <span>Esc 닫기</span>
      </div>
    </div>
  );
}
