import TasksFilter from "./TasksFilter";

export default function Footer({
  todoCount,
  filter,
  onFilterChange,
  onClearCompleted,
}) {
  return (
    <footer className="footer">
      {/* schitaet ostatok zadach */}
      <span className="todo-count">{todoCount} item left</span>

      <TasksFilter filter={filter} onFilterChange={onFilterChange} />
      <button className="class-completed" onClick={onClearCompleted}>
        Clear Completed
      </button>
    </footer>
  );
}
