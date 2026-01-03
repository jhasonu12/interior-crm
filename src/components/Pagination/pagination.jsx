import React from "react";

const Pagination = ({ currentPage, totalPages, onPageChange, limit, onLimitChange, totalItems = 0 }) => {
  const maxVisiblePages = 5; // Limit number of visible pages
  
  const limitOptions = [10, 25, 50, 100];

  const getPageNumbers = () => {
    const pages = [];
    const half = Math.floor(maxVisiblePages / 2);   

    if (totalPages <= maxVisiblePages) {
      return [...Array(totalPages)].map((_, index) => index + 1);
    }

    if (currentPage <= half + 1) {
      return [...Array(maxVisiblePages - 1)]
        .map((_, index) => index + 1)
        .concat(["...", totalPages]);
    }

    if (currentPage >= totalPages - half) {
      return [1, "..."].concat(
        [...Array(maxVisiblePages - 1)].map(
          (_, index) => totalPages - (maxVisiblePages - 2) + index
        )
      );
    }

    return [
      1,
      "...",
      currentPage - 3,
      currentPage - 2,
      currentPage - 1,
      currentPage,
      currentPage + 1,
      currentPage + 2,
      currentPage + 3,
      "...",
      totalPages,
    ];
  };

  // Calculate current range of displayed items
  const startItem = (currentPage - 1) * limit + 1;
  const endItem = Math.min(currentPage * limit, totalItems);

  return (
    <div className="flex flex-col sm:flex-row justify-between items-center w-full mt-4 gap-4">
      {/* Show entries dropdown */}
      <div className="flex items-center gap-3">
        <span className="badge whitespace-nowrap badge-outline-success">Show</span>
        <div className="relative">
          <select
            value={limit}
            onChange={(e) => onLimitChange(Number(e.target.value))}
            className="appearance-none bg-white dark:bg-gray-800 border border-gray-300 dark:border-gray-600 rounded-lg px-4 py-2 pr-8 text-sm font-medium text-gray-700 dark:text-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 hover:border-gray-400 dark:hover:border-gray-500 transition-colors cursor-pointer shadow-sm min-w-[70px]"
          >
            {limitOptions.map((option) => (
              <option key={option} value={option} className="badge whitespace-nowrap badge-outline-secondary">
                {option}
              </option>
            ))}
          </select>
          
          <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
            <svg className="w-4 h-4 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
            </svg>
          </div>
        </div>
        <span className="badge whitespace-nowrap badge-outline-info">entries</span>
      </div>

      {/* Display current range info */}
      {totalItems > 0 && (
        <div className="text-sm text-gray-600 dark:text-gray-400 bg-gray-50 dark:bg-gray-700/50 px-3 py-2 rounded-lg border border-gray-200 dark:border-gray-600">
          Showing <span className="font-semibold text-blue-600 dark:text-blue-400">{startItem}</span> to{" "}
          <span className="font-semibold text-blue-600 dark:text-blue-400">{endItem}</span> of{" "}
          <span className="font-semibold text-gray-800 dark:text-gray-200">{totalItems}</span> entries
        </div>
      )}
      

      {/* Pagination Controls */}
      <ul className="flex items-center space-x-2">
        <li>
          <button
            type="button"
            onClick={() => onPageChange(currentPage - 1)}
            className={`px-3 py-2 rounded-md text-white transition ${
              currentPage === 1
                ? "bg-gray-300 cursor-not-allowed"
                : "bg-primary hover:bg-blue-700"
            }`}
            disabled={currentPage === 1}
          >
            Prev
          </button>
        </li>
        {getPageNumbers().map((page, index) => (
          <li key={index}>
            {page === "..." ? (
              <span className="px-3 py-2 text-gray-500">...</span>
            ) : (
              <button
                type="button"
                onClick={() => onPageChange(page)}
                className={`px-3 py-2 rounded-md transition ${
                  page === currentPage
                    ? "bg-primary text-white"
                    : "bg-gray-200 text-black hover:bg-primary hover:text-white"
                }`}
              >
                {page}
              </button>
            )}
          </li>
        ))}
        <li>
          <button
            type="button"
            onClick={() => onPageChange(currentPage + 1)}
            className={`px-3 py-2 rounded-md text-white transition ${
              currentPage === totalPages
                ? "bg-gray-300 cursor-not-allowed"
                : "bg-primary hover:bg-blue-700"
            }`}
            disabled={currentPage === totalPages}
          >
            Next
          </button>
        </li>
      </ul>
    </div>
  );
};

export default Pagination;
