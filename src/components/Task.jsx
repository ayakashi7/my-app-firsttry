import { useState } from "react";
import { formatDistanceToNow } from "date-fns";

export default function Task({
  title,
  completed,
  created,
  onDeleted,
  onToggleCompleted,
  onUpdateTitle,
}) {
  const [editing, setEditing] = useState(false);

  let classNames = editing ? "editing" : completed ? "completed" : "";
  return (
    <li className={classNames}>
      <div className="view">
        <input
          className="toggle"
          type="checkbox"
          checked={completed}
          onChange={onToggleCompleted}
        />
        <label>
          <span className="description">{title}</span>
          <span className="created">{formatDistanceToNow(created)}</span>
        </label>
        {/* btn-editing */}
        <button
          className="icon icon-edit"
          onClick={() => {
            setEditing((prev) => !prev);
          }}
        ></button>
        {/* btn-deleted */}
        <button className="icon icon-destroy" onClick={onDeleted}></button>
      </div>
      {editing && (
        <input
          type="text"
          className="edit"
          defaultValue={title}
          onKeyDown={(e) => {
            if (e.key === "Enter") setEditing((prev) => !prev);
            if (e.target.value) {
              onUpdateTitle(e.target.value); //rabotaet po enter
            }
          }}
        ></input>
      )}
    </li>
  );
}
