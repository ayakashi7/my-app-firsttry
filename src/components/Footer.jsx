import TasksFilter from "./TasksFilter";

export default function Footer({
  todoCount = 0,
  filter = "all",
  onFilterChange = () => {},
  onClearCompleted = () => {},
}) {
  return (
    <footer className="footer">
      {/* schitaet ostatok zadach */}
      <span className="todo-count">{todoCount} item left</span>
      {/* component filter all/acrive/completed  */}
      <TasksFilter filter={filter} onFilterChange={onFilterChange} />
      {/* delete-btn  */}
      <button className="class-completed" onClick={onClearCompleted}>
        Clear Completed
      </button>
    </footer>
  );
}
