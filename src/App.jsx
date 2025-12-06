import { useState, useEffect } from "react";
import "./App.css";
import TaskForm from "./components/TaskForm";
import TaskList from "./components/TaskList";
import Filters from "./components/Filters";
import Pagination from "./components/Pagination";
import ProgressTracker from "./components/ProgressTracker";
import EditTaskModal from "./components/EditTaskModal";
import SearchBar from "./components/SearchBar";
import { v4 as uuid } from "uuid";

function App() {
  const [tasks, setTasks] = useState(() => {
    try {
      const saved = localStorage.getItem("tasks");
      if (saved) {
        const parsedTasks = JSON.parse(saved);
        return Array.isArray(parsedTasks) ? parsedTasks : [];
      }
    } catch (error) {
      console.error("Error loading tasks from localStorage:", error);
    }
    return [];
  });
  const [filterPriority, setFilterPriority] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);
  const [editTaskData, setEditTaskData] = useState(null);
  const [search, setSearch] = useState("");
  // const [isLoaded, setIsLoaded] = useState(false);

  const TASKS_PER_PAGE = 5;

  // Save data to localStorage whenever tasks change
  useEffect(() => {
    try {
      localStorage.setItem("tasks", JSON.stringify(tasks));
    } catch (error) {
      console.error("Error saving tasks to localStorage:", error);
    }
  }, [tasks]);

  const addTask = (task) => {
    const newTask = { ...task, id: uuid() };
    setTasks([newTask, ...tasks]);
    setCurrentPage(1);
  };

  const deleteTask = (id) => {
    const updated = tasks.filter((t) => t.id !== id);
    setTasks(updated);
  };

  const updateTask = (updatedTask) => {
    const updatedList = tasks.map((t) =>
      t.id === updatedTask.id ? updatedTask : t
    );
    setTasks(updatedList);
    setEditTaskData(null);
  };

  // Filtering
  const filteredTasks = tasks.filter((task) => {
    const byPriority =
      filterPriority === "All" || task.priority === filterPriority;
    const byStatus = filterStatus === "All" || task.status === filterStatus;
    const bySearch = task.title.toLowerCase().includes(search.toLowerCase());

    return byPriority && byStatus && bySearch;
  });

  // Pagination Logic
  const start = (currentPage - 1) * TASKS_PER_PAGE;
  const paginatedTasks = filteredTasks.slice(start, start + TASKS_PER_PAGE);
  const totalPages = Math.ceil(filteredTasks.length / TASKS_PER_PAGE);

  return (
    <div>
      <h1>Task Manager</h1>

      <TaskForm addTask={addTask} />

      <SearchBar
        search={search}
        setSearch={setSearch}
        resetPage={() => setCurrentPage(1)}
      />

      <Filters
        filterPriority={filterPriority}
        setFilterPriority={setFilterPriority}
        filterStatus={filterStatus}
        setFilterStatus={setFilterStatus}
        resetPage={() => setCurrentPage(1)}
      />

      <ProgressTracker tasks={tasks} />

      <TaskList
        tasks={paginatedTasks}
        deleteTask={deleteTask}
        startEdit={(task) => setEditTaskData(task)}
      />

      {editTaskData && (
        <EditTaskModal
          task={editTaskData}
          onSave={updateTask}
          onClose={() => setEditTaskData(null)}
        />
      )}

      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        setCurrentPage={setCurrentPage}
      />
    </div>
  );
}

export default App;
