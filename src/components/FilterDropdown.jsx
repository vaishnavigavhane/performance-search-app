function FilterDropdown({ options, value, onChange }) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value)}
      className="filter-select"
    >
      {options.map((dept, index) => (
        <option key={index} value={dept}>
          {dept}
        </option>
      ))}
    </select>
  );
}

export default FilterDropdown;