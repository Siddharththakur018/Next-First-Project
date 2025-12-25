import React from "react";

interface SearchBarProps {
  placeholder?: string;
  className?: string;
  onChange?: (value: string) => void;
}

const SearchBar: React.FC<SearchBarProps> = ({
  placeholder = "Search...",
  className = "",
  onChange,
}) => {
  return (
    <>
      <input
        type="text"
        className={className}
        placeholder={placeholder}
        onChange={(e) => onChange?.(e.target.value)}
      />
    </>
  );
};

export default SearchBar;
