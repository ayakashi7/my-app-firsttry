import { useState } from "react";
import NewTaskForm from "./components/NewTaskForm";
import TaskList from "./components/TaskList";
import Footer from "./components/Footer";
import { tecSto } from "./components/TaskLyrics";

export default function App() {
  const [todos, setTodos] = useState(
    tecSto.map((task) => {
      task.created = new Date();
      return task;
    }),
  );
  const [filter, setFilter] = useState("all");
  // udalit zadachu po idishke
  const deleteTask = (id) => {
    setTodos(todos.filter((task) => task.id !== id));
  };

  // sdelano/ne sdelano
  const toggleTaskCompleted = (id) => {
    setTodos(
      todos.map((task) =>
        task.id === id ? { ...task, completed: !task.completed } : task,
      ),
    );
  };
  // popravka/edit
  const handleEditClick = (id) => {
    setTodos(
      todos.map((task) => (task.id === id ? { ...task, editing: true } : task)),
    );
  };

  // description
  const handleUpdateTitle = (id, newTitle) => {
    setTodos(
      todos.map((task) =>
        task.id === id ? { ...task, title: newTitle } : task,
      ),
    );
  };
  // reset
  const clearCompleted = () => {
    setTodos((prev) => prev.filter((task) => !task.completed));
  };
  const filteredTodos = todos.filter((task) => {
    if (filter === "active") return !task.completed;
    if (filter === "completed") return task.completed;
    return true; //all vse taski vozvrat
  });
  // dobavlenie
  const addTask = (text) => {
    const newTask = {
      id: Date.now(),
      title: text,
      completed: false,
      created: Date.now(),
    };
    setTodos((prev) => [...prev, newTask]);
  };
  const todoCount = todos.filter((t) => !t.completed).length;
  //  main-container-app
  return (
    <section className="todoapp">
      <NewTaskForm onAddTask={addTask} />
      <section className="main">
        {/* peredayu todos */}
        <TaskList
          todos={filteredTodos}
          onDeleted={deleteTask}
          onToggleCompleted={toggleTaskCompleted}
          onEditClick={handleEditClick}
          onUpdateTitle={handleUpdateTitle}
        />

        {/* footer */}
        <Footer
          todoCount={todoCount}
          filter={filter}
          onFilterChange={setFilter}
          onClearCompleted={clearCompleted}
        />
      </section>
    </section>
  );
}
