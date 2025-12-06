function Pagination({ currentPage, totalPages, setCurrentPage }) {
    return (
        <div className="pagination-container">
            <button
                disabled={currentPage === 1}
                onClick={() => setCurrentPage(currentPage - 1)}
            >
                Prev
            </button>

            <span>
                Page {currentPage} of {totalPages || 1}
            </span>

            <button
                disabled={currentPage === totalPages || totalPages === 0}
                onClick={() => setCurrentPage(currentPage + 1)}
            >
                Next
            </button>
        </div>
    );
}

export default Pagination;
