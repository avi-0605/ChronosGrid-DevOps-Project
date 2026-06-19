import React from 'react';
import { FiSearch } from 'react-icons/fi';

const SearchBar = ({
  value,
  onChange,
  placeholder = 'Search transactions, banks, regions...',
  className = '',
  ...props
}) => {
  return (
    <div className={`search-bar-container ${className}`} {...props}>
      <FiSearch className="search-icon" size={16} />
      <input
        type="text"
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="search-input"
      />
    </div>
  );
};

export default SearchBar;
