import { useState, useMemo, useEffect } from "react";
import SearchInput from "./components/SearchInput";
import FilterDropdown from "./components/FilterDropdown";
import ResultsList from "./components/ResultsList";
import useDebounce from "./hooks/useDebounce";
import useUsers from "./hooks/useUsers";
import { filterData } from "./utils/filterUtils";

function App() {
  const { users, loading, error } = useUsers();

  const [searchTerm, setSearchTerm] = useState("");
  const [department, setDepartment] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const itemsPerPage = 8;

  const debouncedSearchTerm = useDebounce(searchTerm, 300);

  const filteredResults = useMemo(() => {
    return filterData(users, debouncedSearchTerm, department);
  }, [users, debouncedSearchTerm, department]);

  useEffect(() => {
    setCurrentPage(1);
  }, [debouncedSearchTerm, department]);

  const totalPages = Math.ceil(filteredResults.length / itemsPerPage);

  const paginatedResults = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return filteredResults.slice(start, start + itemsPerPage);
  }, [filteredResults, currentPage]);

  const departments = [
    "All",
    ...new Set(users.map((u) => u.company.department)),
  ];

  if (loading) return <p>Loading users...</p>;
  if (error) return <p>Error: {error}</p>;

 return (
  <div className="page">
    <div className="container">
      <div className="header">
        <h1 >User Directory</h1>
        <p className="subtitle">
          High-performance search with optimized filtering
        </p>
      </div>

      <div className="controls">
        <SearchInput value={searchTerm} onChange={setSearchTerm} />
        <FilterDropdown
          options={departments}
          value={department}
          onChange={setDepartment}
        />
      </div>

      <ResultsList results={paginatedResults} />

      <div className="pagination">
        <button
          disabled={currentPage === 1}
          onClick={() => setCurrentPage((prev) => prev - 1)}
        >
          Previous
        </button>

        <span>
          {currentPage} / {totalPages || 1}
        </span>

        <button
          disabled={currentPage === totalPages}
          onClick={() => setCurrentPage((prev) => prev + 1)}
        >
          Next
        </button>
      </div>
    </div>
  </div>
);
}

export default App;