import React from "react";
import PropTypes from "prop-types";
import { Link } from "react-router-dom";

const Breadcrumb = ({ items }) => {
  return (
    <div className="mb-5">
      <ol className="flex font-semibold text-gray-500 dark:text-white-dark p-2">
        {items.map((item, index) => (
          <li
            key={index}
            className={index !== 0 ? "before:px-1.5 before:content-['/']" : ""}
          >
            {item.link ? (
              <Link
                to={item.link}
                className={`${
                  index === items.length - 1
                    ? "text-black dark:text-white-light"
                    : "hover:text-gray-500/70 dark:hover:text-white-dark/70"
                }`}
              >
                {item.label}
              </Link> 
            ) : (
              <span
                className={`${
                  index === items.length - 1
                    ? "text-black dark:text-white-light"
                    : "text-gray-500 dark:text-white-dark"
                }`}
              >
                {item.label}
              </span>
            )}
          </li>
        ))}
      </ol>
    </div>
  );
};

Breadcrumb.propTypes = {
  items: PropTypes.arrayOf(
    PropTypes.shape({
      label: PropTypes.string.isRequired,
      link: PropTypes.string, // Optional: If provided, it becomes a clickable link
    })
  ).isRequired,
};

export default Breadcrumb;
