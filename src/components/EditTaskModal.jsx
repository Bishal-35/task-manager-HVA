import { useState } from "react";

function EditTaskModal({ task, onClose, onSave }) {
    const [title, setTitle] = useState(task.title);
    const [description, setDescription] = useState(task.description);
    const [priority, setPriority] = useState(task.priority);
    const [status, setStatus] = useState(task.status);

    const handleSave = () => {
        onSave({
            ...task,
            title,
            description,
            priority,
            status
        });
    };

    return (
        <div className="modal-overlay">
            <div className="modal-content">
                <h3>Edit Task</h3>

                <input value={title} onChange={(e) => setTitle(e.target.value)} />
                <textarea value={description} onChange={(e) => setDescription(e.target.value)} />

                <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                </select>

                <select value={status} onChange={(e) => setStatus(e.target.value)}>
                    <option>Pending</option>
                    <option>In Progress</option>
                    <option>Completed</option>
                </select>

                <div style={{ marginTop: "15px" }}>
                    <button onClick={handleSave}>Save</button>
                    <button className="cancel-btn" onClick={onClose}>Cancel</button>
                </div>
            </div>
        </div>
    );
}

export default EditTaskModal;
