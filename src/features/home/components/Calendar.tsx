import { useState } from 'react';
import CalendarDay from './CalendarDay';
import CalendarTaskDot from './CalendarTaskDot';
import dotGreen from '../../../assets/home/dot-green.svg';
import dotOrange from '../../../assets/home/dot-orange.svg';

type TaskColor = 'blue' | 'pink' | 'yellow';
type ProjectColor = TaskColor | 'green' | 'orange';

interface CalendarTask {
  date: string;
  color: TaskColor;
}

interface CalendarProject {
  id: string;
  name: string;
  color: ProjectColor;
}

interface CalendarProps {
  tasks?: CalendarTask[];
  projects?: CalendarProject[];
  selectedDate?: string | null;
  onDateSelect?: (date: string | null) => void;
  initialDate?: Date;
  minMonth?: Date;
  maxMonth?: Date;
}

const weekdays = ['일', '월', '화', '수', '목', '금', '토'];

function formatDate(year: number, month: number, day: number) {
  return `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
}

function monthIndex(date: Date) {
  return date.getFullYear() * 12 + date.getMonth();
}

export default function Calendar({
  tasks = [],
  projects = [],
  selectedDate,
  onDateSelect,
  initialDate,
  minMonth,
  maxMonth,
}: CalendarProps) {
  const today = new Date();

  const [currentMonth, setCurrentMonth] = useState(() => initialDate ?? new Date());

  const [localSelectedDate, setLocalSelectedDate] = useState<string | null>(null);

  const activeDate = selectedDate === undefined ? localSelectedDate : selectedDate;

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const todayKey = formatDate(today.getFullYear(), today.getMonth(), today.getDate());

  const firstDay = new Date(year, month, 1).getDay();

  const lastDate = new Date(year, month + 1, 0).getDate();

  const weekCount = Math.max(5, Math.ceil((firstDay + lastDate) / 7));

  const calendarDays = Array.from({ length: weekCount * 7 }, (_, index) => {
    const day = index - firstDay + 1;
    return day > 0 && day <= lastDate ? day : null;
  });

  const previousDisabled =
    minMonth !== undefined && monthIndex(currentMonth) <= monthIndex(minMonth);

  const nextDisabled = maxMonth !== undefined && monthIndex(currentMonth) >= monthIndex(maxMonth);

  const monthPrefix = `${year}-${String(month + 1).padStart(2, '0')}`;

  const monthTasks = tasks.filter((task) => task.date.startsWith(`${monthPrefix}-`));

  function moveMonth(amount: number) {
    setCurrentMonth((previous) => {
      return new Date(previous.getFullYear(), previous.getMonth() + amount, 1);
    });
  }

  function selectDate(date: string) {
    const nextDate = activeDate === date ? null : date;

    setLocalSelectedDate(nextDate);
    onDateSelect?.(nextDate);
  }

  return (
    <div className="flex min-h-[378px] w-full min-w-[342px] flex-col gap-[8px] rounded-[12px] border border-[#F6F6F6] bg-white p-[16px] shadow-[0_2px_8px_#1010100D]">
      {/* 연도 및 월 이동 */}
      <div className="flex w-full items-center justify-between">
        <p className="text-[16px] leading-[22px] font-bold text-[#101010]">
          {year}년 {month + 1}월
        </p>

        <div className="flex gap-[8px]">
          <button
            type="button"
            aria-label="이전 달"
            disabled={previousDisabled}
            onClick={() => moveMonth(-1)}
            className="flex size-[32px] cursor-pointer items-center justify-center p-[4px] text-[16px] leading-[22px] font-medium text-[#101010] disabled:cursor-default disabled:opacity-40"
          >
            ‹
          </button>

          <button
            type="button"
            aria-label="다음 달"
            disabled={nextDisabled}
            onClick={() => moveMonth(1)}
            className="flex size-[32px] cursor-pointer items-center justify-center p-[4px] text-[16px] leading-[22px] font-medium text-[#101010] disabled:cursor-default disabled:opacity-40"
          >
            ›
          </button>
        </div>
      </div>

      {/* 요일 */}
      <div className="flex w-full justify-between">
        {weekdays.map((weekday, index) => (
          <span
            key={weekday}
            className={`w-[44px] text-center text-[12px] leading-[18px] font-medium ${
              index === 0 ? 'text-[#E65B70]' : index === 6 ? 'text-[#5C41FE]' : 'text-[#595959]'
            }`}
          >
            {weekday}
          </span>
        ))}
      </div>

      {/* 날짜 */}
      {Array.from({ length: weekCount }, (_, week) => (
        <div key={week} className="flex w-full justify-between">
          {calendarDays.slice(week * 7, week * 7 + 7).map((day, index) => {
            if (day === null) {
              return <div key={`empty-${index}`} className="size-[44px] shrink-0" />;
            }

            const date = formatDate(year, month, day);

            const dayTasks = monthTasks
              .filter((task) => task.date === date)
              .map((task) => task.color);

            return (
              <CalendarDay
                key={date}
                day={day}
                state={date === activeDate ? 'selected' : date === todayKey ? 'today' : 'default'}
                tasks={dayTasks}
                onClick={() => selectDate(date)}
              />
            );
          })}
        </div>
      ))}

      {/* 프로젝트 색상 범례 */}
      {monthTasks.length > 0 && projects.length > 0 && (
        <div className="flex w-full shrink-0 [scrollbar-width:none] items-center gap-[12px] overflow-x-auto overflow-y-hidden [&::-webkit-scrollbar]:hidden">
          {projects.map((project) => (
            <div key={project.id} className="flex shrink-0 items-center gap-[4px]">
              {project.color === 'green' || project.color === 'orange' ? (
                <img
                  src={project.color === 'green' ? dotGreen : dotOrange}
                  alt=""
                  className="block shrink-0"
                />
              ) : (
                <CalendarTaskDot color={project.color} />
              )}

              <span className="text-[12px] leading-[18px] whitespace-nowrap text-[#595959]">
                {project.name}
              </span>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
