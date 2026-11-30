import React from "react";

const Filter = ({ filter, setFilter }) => {
  return (
    <div className="filter__container">
      <h2 className="results__title">Movie Results</h2>

      <select
        className="filter"
        value={filter}
        onChange={(event) => setFilter(event.target.value)}
        aria-label="Sort movies"
      >
        <option value="default">Sort Movies</option>
        <option value="A-Z">Alphabetical (A-Z)</option>
        <option value="Z-A">Alphabetical (Z-A)</option>
        <option value="newest">Newest to Oldest</option>
        <option value="oldest">Oldest to Newest</option>
      </select>
    </div>
  );
};

export default Filter;