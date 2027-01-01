import { useEffect, useRef, useState } from 'react';
import { cn } from '@/shared/utils/cn';
import chevronDown from '@/assets/dashboard/agenda-chevron-down.svg';
import chevronUp from '@/assets/dashboard/agenda-chevron-up.svg';
import checkIcon from '@/assets/dashboard/agenda-check.svg';

export interface Agenda {
  id: string;
  title: string;
  date: string;
}

interface AgendaSelectProps {
  agendas: Agenda[];
  selectedId: string;
  onSelect: (id: string) => void;
  className?: string;
}

export default function AgendaSelect({
  agendas,
  selectedId,
  onSelect,
  className,
}: AgendaSelectProps) {
  const [isOpen, setIsOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const selectedAgenda = agendas.find((agenda) => agenda.id === selectedId);

  useEffect(() => {
    if (!isOpen) return;

    function handleOutsideClick(event: PointerEvent) {
      if (event.target instanceof Node && !containerRef.current?.contains(event.target)) {
        setIsOpen(false);
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setIsOpen(false);
      }
    }

    document.addEventListener('pointerdown', handleOutsideClick);
    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('pointerdown', handleOutsideClick);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen]);

  if (!selectedAgenda) return null;

  return (
    <div ref={containerRef} className={cn('relative inline-block max-w-full', className)}>
      <button
        type="button"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex max-w-full cursor-pointer items-center gap-1.5 text-left"
      >
        <span className="text-body1-bold text-gray-black truncate">{selectedAgenda.title}</span>

        <img src={isOpen ? chevronUp : chevronDown} alt="" className="shrink-0" />

        <span className="text-caption1-regular text-gray-3 shrink-0">{selectedAgenda.date}</span>
      </button>

      {isOpen && (
        <div className="shadow-agenda-dropdown border-gray-1 bg-gray-white absolute top-8 -left-1.5 z-10 flex w-[260px] flex-col overflow-hidden rounded-[14px] border p-1.5">
          {agendas.map((agenda) => {
            const isSelected = agenda.id === selectedId;

            return (
              <button
                key={agenda.id}
                type="button"
                aria-pressed={isSelected}
                onClick={() => {
                  onSelect(agenda.id);
                  setIsOpen(false);
                }}
                className={cn(
                  'flex w-full cursor-pointer items-center justify-between rounded-[10px] py-[11px] pr-2.5 pl-3 text-left',
                  isSelected && 'bg-secondary-5',
                )}
              >
                <span className="flex items-baseline gap-2">
                  <span
                    className={`w-[158px] shrink-0 truncate ${
                      isSelected
                        ? 'text-body3-bold text-secondary-1'
                        : 'text-body3-regular text-gray-black'
                    }`}
                  >
                    {agenda.title}
                  </span>

                  <span className="text-caption1-regular text-gray-3 shrink-0">{agenda.date}</span>
                </span>

                {isSelected && <img src={checkIcon} alt="" className="shrink-0" />}
              </button>
            );
          })}
        </div>
      )}
    </div>
  );
}
