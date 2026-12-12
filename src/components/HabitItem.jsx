const calculateStreak = (completedDates) => {
  let streak = 0;
  const checkDate = new Date();

  while (true) {
    const dateStr = checkDate.toISOString().split('T')[0];
    if (completedDates.includes(dateStr)) {
      streak++;
      checkDate.setDate(checkDate.getDate() - 1);
    } else {
      if (streak === 0 && dateStr === new Date().toISOString().split('T')[0]) {
        checkDate.setDate(checkDate.getDate() - 1);
        continue;
      }
      break;
    }
  }
  return streak;
};

const getShortDayName = (dateStr) => {
  const days = ['Нд', 'Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб'];
  const date = new Date(dateStr);
  return days[date.getDay()];
};

function HabitItem({ habit, last7Days, onToggleDate, onDelete }) {
  const streak = calculateStreak(habit.completedDates);

  return (
    <div className="habit-card">
      <div className="habit-info">
        <span className="habit-icon">{habit.icon}</span>
        <div>
          <h3 className="habit-title">{habit.title}</h3>
          <span className="habit-streak">Серія: {streak} дн. 🔥</span>
        </div>
      </div>

      <div className="habit-actions">
        <div className="days-grid">
          {last7Days.map((dateStr) => {
            const isCompleted = habit.completedDates.includes(dateStr);
            const dayNum = dateStr.split('-')[2];
            return (
              <button
                key={dateStr}
                className={`day-btn ${isCompleted ? 'completed' : ''}`}
                onClick={() => onToggleDate(habit.id, dateStr)}
                title={dateStr}
              >
                <span className="day-name">{getShortDayName(dateStr)}</span>
                <span className="day-num">{dayNum}</span>
              </button>
            );
          })}
        </div>
        <button
          className="delete-btn"
          onClick={() => onDelete(habit.id)}
          title="Видалити звичку"
        >
          ✕
        </button>
      </div>
    </div>
  );
}

export default HabitItem;
