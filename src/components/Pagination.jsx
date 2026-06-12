import React from "react";

const Pagination = ({currentPage, totalPages, onPageChange, onPerPageChange, perPage}) => {
  
  function getPageNumbers() {
    if (totalPages <= 7) {
      return Array.from(
        { length: totalPages },
        (_, index) => index + 1
      );
    }

    const includedPages = new Set();

    includedPages.add(1);
    includedPages.add(totalPages);

    for (
      let i = currentPage - 2;
      i <= currentPage + 2;
      i++
    ) {
      if (i > 1 && i < totalPages) {
        includedPages.add(i);
      }
    }

    const sortedPages = [...includedPages].sort(
      (a, b) => a - b
    );

    const result = [];

    for (let i = 0; i < sortedPages.length; i++) {
      const page = sortedPages[i];
      if (i > 0) {
        const previousPage = sortedPages[i - 1];
        if (page - previousPage > 1) {
          result.push("...");
        }
      }
      result.push(page);
    }

    return result;
  }

  const pageNumbers = getPageNumbers();

  return (
    <div className="pagination">
      <div className="pagination-left">
        <p>
          Page {currentPage} of {totalPages}
        </p>
      </div>

      <div className="pagination-center">
        <button onClick={() => onPageChange(1)} disabled={currentPage === 1}>First</button>

        <button onClick={() => onPageChange(currentPage - 1)} disabled={currentPage === 1}>Prev</button>

        {pageNumbers.map((item, index) => {
          if (item === "...") {
            return (
              <span key={index}>
                ...
              </span>
            );
          }

          return (
            <button
              key={item}
              className={
                item === currentPage
                  ? "active"
                  : ""
              }
              onClick={() =>
                onPageChange(item)
              }
            >
              {item}
            </button>
          );
        })}

        <button onClick={() => onPageChange(currentPage + 1)} disabled={currentPage === totalPages}>
          Next
        </button>

        <button onClick={() => onPageChange(totalPages)} disabled={currentPage === totalPages}>
          Last
        </button>
      </div>

      <div className="pagination-right">
        <label>Per Page</label>

        <select value={perPage} onChange={(e) => onPerPageChange(Number(e.target.value))}>
          <option value={6}>6</option>
          <option value={12}>12</option>
          <option value={24}>24</option>
        </select>

      </div>

    </div>
  );
};

export default Pagination;