function Filters({ filterPriority, setFilterPriority, filterStatus, setFilterStatus, resetPage }) {
    const handlePriority = (e) => {
        setFilterPriority(e.target.value);
        resetPage();
    };

    const handleStatus = (e) => {
        setFilterStatus(e.target.value);
        resetPage();
    };

    return (
        <div className="filters-container">
            <h3 style={{ width: "100%", margin: "0 0 10px 0" }}>Filters</h3>

            <select value={filterPriority} onChange={handlePriority}>
                <option>All</option>
                <option>Low</option>
                <option>Medium</option>
                <option>High</option>
            </select>

            <select value={filterStatus} onChange={handleStatus}>
                <option>All</option>
                <option>Pending</option>
                <option>In Progress</option>
                <option>Completed</option>
            </select>
        </div>
    );
}

export default Filters;
