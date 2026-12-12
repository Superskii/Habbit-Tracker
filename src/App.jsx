import { useState, useEffect } from 'react';
import Header from './components/Header';
import HabitForm from './components/HabitForm';
import HabitList from './components/HabitList';
import './App.css';

const getLast7Days = () => {
  const days = [];
  for (let i = 6; i >= 0; i--) {
    const d = new Date();
    d.setDate(d.getDate() - i);
    days.push(d.toISOString().split('T')[0]);
  }
  return days;
};

function App() {
  const [habits, setHabits] = useState(() => {
    const saved = localStorage.getItem('habits_data');
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            title: 'Читати 20 хвилин',
            icon: '📚',
            completedDates: [],
          },
          {
            id: 2,
            title: 'Випити 2 літри води',
            icon: '💧',
            completedDates: [],
          },
        ];
  });

  const [filter, setFilter] = useState('all');
  const last7Days = getLast7Days();
  const todayStr = last7Days[last7Days.length - 1];

  useEffect(() => {
    localStorage.setItem('habits_data', JSON.stringify(habits));
  }, [habits]);

  const addHabit = (title, icon) => {
    const newHabit = {
      id: Date.now(),
      title,
      icon,
      completedDates: [],
    };
    setHabits([newHabit, ...habits]);
  };

  const deleteHabit = (id) => {
    setHabits(habits.filter((habit) => habit.id !== id));
  };

  const toggleDate = (habitId, dateStr) => {
    setHabits(
      habits.map((habit) => {
        if (habit.id !== habitId) return habit;
        const isCompleted = habit.completedDates.includes(dateStr);
        const updatedDates = isCompleted
          ? habit.completedDates.filter((d) => d !== dateStr)
          : [...habit.completedDates, dateStr];
        return { ...habit, completedDates: updatedDates };
      })
    );
  };

  const filteredHabits = habits.filter((habit) => {
    const isDoneToday = habit.completedDates.includes(todayStr);
    if (filter === 'completed') return isDoneToday;
    if (filter === 'uncompleted') return !isDoneToday;
    return true;
  });

  const completedTodayCount = habits.filter((h) =>
    h.completedDates.includes(todayStr)
  ).length;

  return (
    <div className="app-container">
      <Header
        total={habits.length}
        completed={completedTodayCount}
        todayStr={todayStr}
      />
      <HabitForm onAdd={addHabit} />
      <div className="filters">
        <button
          className={filter === 'all' ? 'active' : ''}
          onClick={() => setFilter('all')}
        >
          Усі ({habits.length})
        </button>
        <button
          className={filter === 'completed' ? 'active' : ''}
          onClick={() => setFilter('completed')}
        >
          Виконані сьогодні
        </button>
        <button
          className={filter === 'uncompleted' ? 'active' : ''}
          onClick={() => setFilter('uncompleted')}
        >
          Невиконані
        </button>
      </div>
      <HabitList
        habits={filteredHabits}
        last7Days={last7Days}
        onToggleDate={toggleDate}
        onDelete={deleteHabit}
      />
    </div>
  );
}

export default App;
