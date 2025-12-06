import TaskItem from "./TaskItem";

function TaskList({ tasks, deleteTask, startEdit }) {
    return (
        <div>
            <h2>Tasks</h2>
            {tasks.length === 0 ? (
                <p>No tasks found.</p>
            ) : (
                tasks.map((task) => (
                    <TaskItem key={task.id} task={task} deleteTask={deleteTask} startEdit={startEdit} />
                ))
            )}
        </div>
    );
}

export default TaskList;
