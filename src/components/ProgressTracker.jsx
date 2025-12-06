function ProgressTracker({ tasks }) {
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === "Completed").length;
    const percent = total === 0 ? 0 : Math.round((completed / total) * 100);

    return (
        <div className="progress-container">
            <h3>Progress</h3>
            <p>
                Completed: {completed} / {total} tasks ({percent}%)
            </p>

            <div className="progress-bar">
                <div className="progress-fill" style={{ width: `${percent}%` }} />
            </div>
        </div>
    );
}

export default ProgressTracker;
