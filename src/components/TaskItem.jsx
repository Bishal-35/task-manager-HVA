function TaskItem({ task, deleteTask, startEdit }) {
    return (
        <div className="task-item">
            <h3>{task.title}</h3>
            <p>{task.description}</p>
            <p><strong>Priority:</strong> {task.priority}</p>
            <p><strong>Status:</strong> {task.status}</p>

            <button onClick={() => startEdit(task)}>Edit</button>
            <button className="delete-btn" onClick={() => deleteTask(task.id)}>
                Delete
            </button>
        </div>
    );
}

export default TaskItem;
