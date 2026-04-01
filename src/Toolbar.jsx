import React from 'react';

function Toolbar({ filters, selected, onSelectFilter }) {
  // Защита от undefined
  if (!filters) return null;

  return (
    <div className="toolbar">
      {filters.map((filter) => (
        <button
          type="button"
          key={filter}
          className={filter === selected ? 'toolbar__btn toolbar__btn_active' : 'toolbar__btn'}
          onClick={() => onSelectFilter(filter)}
        >
          {filter}
        </button>
      ))}
    </div>
  );
}

export default Toolbar;