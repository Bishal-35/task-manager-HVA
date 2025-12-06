function SearchBar({ search, setSearch, resetPage }) {
    return (
        <div className="search-box">
            <input
                type="text"
                placeholder="Search tasks..."
                value={search}
                onChange={(e) => {
                    setSearch(e.target.value);
                    resetPage();
                }}
            />
        </div>
    );
}

export default SearchBar;
