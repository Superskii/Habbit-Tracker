import { useState } from 'react';

const ICONS = ['🔥', '📚', '💧', '🏃', '💻', '🧘', '🍎', '💤'];

function HabitForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [selectedIcon, setSelectedIcon] = useState(ICONS[0]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onAdd(title.trim(), selectedIcon);
    setTitle('');
  };

  return (
    <form className="habit-form" onSubmit={handleSubmit}>
      <select
        value={selectedIcon}
        onChange={(e) => setSelectedIcon(e.target.value)}
        className="icon-select"
      >
        {ICONS.map((icon) => (
          <option key={icon} value={icon}>
            {icon}
          </option>
        ))}
      </select>
      <input
        type="text"
        placeholder="Назва нової звички..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="habit-input"
      />
      <button type="submit" className="add-btn">
        Додати
      </button>
    </form>
  );
}

export default HabitForm;
