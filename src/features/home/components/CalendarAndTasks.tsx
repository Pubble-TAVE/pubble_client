import { useState } from 'react';
import Calendar from './Calendar';
import TaskRow from './TaskRow';

type TaskColor = 'blue' | 'pink' | 'yellow';
type ProjectColor = TaskColor | 'green' | 'orange';

interface Task {
  id: string;
  title: string;
  projectName: string;
  date: string;
  color: TaskColor;
  checked: boolean;
}

interface Project {
  id: string;
  name: string;
  color: ProjectColor;
}

interface CalendarAndTasksProps {
  tasks: Task[];
  projects: Project[];
  onTaskChange: (id: string, checked: boolean) => void;
  initialDate?: Date;
  minMonth?: Date;
  maxMonth?: Date;
}

function formatTaskDate(date: string) {
  const [, month, day] = date.split('-');

  return `${Number(month)}월 ${Number(day)}일`;
}

export default function CalendarAndTasks({
  tasks,
  projects,
  onTaskChange,
  initialDate,
  minMonth,
  maxMonth,
}: CalendarAndTasksProps) {
  const [selectedDate, setSelectedDate] = useState<string | null>(null);

  const visibleTasks = selectedDate ? tasks.filter((task) => task.date === selectedDate) : tasks;

  return (
    <section className="bg-gray-white flex h-[834px] min-h-[500px] w-[461px] flex-col gap-[20px] overflow-hidden rounded-[16px] p-[24px]">
      <h2 className="text-gray-black shrink-0 text-[20px] leading-[26px] font-bold">캘린더</h2>

      <div className="w-full shrink-0">
        <Calendar
          tasks={tasks}
          projects={projects}
          selectedDate={selectedDate}
          onDateSelect={setSelectedDate}
          initialDate={initialDate}
          minMonth={minMonth}
          maxMonth={maxMonth}
        />
      </div>

      <h2 className="text-gray-black shrink-0 text-[20px] leading-[26px] font-bold">
        {selectedDate ? `${formatTaskDate(selectedDate)} 할 일` : '할 일'}
      </h2>

      <div className="[&::-webkit-scrollbar-thumb]:bg-gray-3 [&::-webkit-scrollbar-track]:bg-gray-1 flex min-h-0 w-full flex-1 flex-col gap-[16px] overflow-x-hidden overflow-y-auto p-[4px] [&::-webkit-scrollbar]:w-[4px] [&::-webkit-scrollbar-thumb]:rounded-[2px] [&::-webkit-scrollbar-track]:rounded-[2px]">
        {visibleTasks.map((task) => (
          <TaskRow
            key={task.id}
            title={task.title}
            detail={`${task.projectName} · ${formatTaskDate(task.date)}`}
            color={task.color}
            checked={task.checked}
            onChange={(checked) => onTaskChange(task.id, checked)}
          />
        ))}
      </div>
    </section>
  );
}
