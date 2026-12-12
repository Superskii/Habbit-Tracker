function Header({ total, completed, todayStr }) {
  const percentage = total === 0 ? 0 : Math.round((completed / total) * 100);

  return (
    <header className="header">
      <div className="header-top">
        <h1>Habit Tracker</h1>
        <span className="date-badge">{todayStr}</span>
      </div>
      <div className="progress-section">
        <div className="progress-info">
          <span>Прогрес за сьогодні</span>
          <span>
            {completed} з {total} ({percentage}%)
          </span>
        </div>
        <div className="progress-bar-bg">
          <div
            className="progress-bar-fill"
            style={{ width: `${percentage}%` }}
          ></div>
        </div>
      </div>
    </header>
  );
}

export default Header;
