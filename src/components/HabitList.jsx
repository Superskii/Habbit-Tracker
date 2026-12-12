import HabitItem from './HabitItem';

function HabitList({ habits, last7Days, onToggleDate, onDelete }) {
  if (habits.length === 0) {
    return <p className="empty-state">Список звичок порожній</p>;
  }

  return (
    <div className="habit-list">
      {habits.map((habit) => (
        <HabitItem
          key={habit.id}
          habit={habit}
          last7Days={last7Days}
          onToggleDate={onToggleDate}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}

export default HabitList;
