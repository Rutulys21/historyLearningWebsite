import { useEffect, useState } from "react";

import { fetchFilterOptions } from "../api/tasksApi";

const EMPTY_FILTERS = {
  examId: "",
  period: "",
  type: "",
};

export const MODE = {
  PRACTICE: "PRACTICE",
  EXAM: "EXAM",
};
/*
Valdo užduočių filtrų ir praktikos arba egzamino režimo būseną
*/
export function useTaskFilters({ onError }) {
  const [mode, setMode] = useState(MODE.EXAM);
  const [filterOptions, setFilterOptions] = useState(null);
  const [filters, setFilters] = useState(EMPTY_FILTERS);
  const [isFiltersLoading, setIsFiltersLoading] = useState(true);
  const [isFiltersCollapsed, setIsFiltersCollapsed] = useState(false);

  useEffect(() => {
    let ignore = false;

    async function loadFilterOptions() {
      try {
        setIsFiltersLoading(true);
        onError(null);

        const data = await fetchFilterOptions();

        if (!ignore) {
          setFilterOptions(data);
        }
      } catch (error) {
        if (!ignore) {
          onError(error.message);
        }
      } finally {
        if (!ignore) {
          setIsFiltersLoading(false);
        }
      }
    }

    loadFilterOptions();

    return () => {
      ignore = true;
    };
  }, [onError]);

  /*
  Pakeičia praktikos arba egzamino režimą

  Egzamino režime užduotys pasirenkamos pagal konkretų egzaminą, todėl praktikai skirti periodas ir tipas filtrai išvalomi.
  */
  function changeMode(newMode) {
    setMode(newMode);

    if (newMode === MODE.EXAM) {
      setFilters((prev) => ({
        ...prev,
        period: "",
        type: "",
      }));
    }
  }

  function resetFilters() {
    setFilters(EMPTY_FILTERS);
  }

  // function collapseFilters() {
  //   setIsFiltersCollapsed(true);
  // }

  function toggleFilters() {
    setIsFiltersCollapsed((prev) => !prev);
  }

  return {
    mode,
    filterOptions,
    filters,
    isFiltersLoading,
    isFiltersCollapsed,
    setFilters,
    changeMode,
    resetFilters,
    // collapseFilters,
    toggleFilters,
  };
}
