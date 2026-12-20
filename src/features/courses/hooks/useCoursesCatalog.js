import { useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  clearCompareCourses,
  fetchCourses,
  resetCourseFilters,
  selectAllCourses,
  selectCompareCourseIds,
  selectComparedCourses,
  selectCourseFilters,
  selectCoursesError,
  selectCoursesStatus,
  selectFilteredCourses,
  setClassTypePreference,
  setLevelGroupFilter,
  setSearchQueryFilter,
  toggleCompareCourse,
} from '../coursesSlice';

export function useCoursesCatalog() {
  const dispatch = useDispatch();
  const allCourses = useSelector(selectAllCourses);
  const filteredCourses = useSelector(selectFilteredCourses);
  const status = useSelector(selectCoursesStatus);
  const error = useSelector(selectCoursesError);
  const filters = useSelector(selectCourseFilters);
  const compareIds = useSelector(selectCompareCourseIds);
  const comparedCourses = useSelector(selectComparedCourses);

  useEffect(() => {
    dispatch(fetchCourses());
  }, [dispatch]);

  const handleRetry = useCallback(() => {
    dispatch(fetchCourses({ force: true }));
  }, [dispatch]);

  const handleLevelChange = useCallback(
    (levelGroup) => {
      dispatch(setLevelGroupFilter(levelGroup));
    },
    [dispatch]
  );

  const handleSearchChange = useCallback(
    (searchQuery) => {
      dispatch(setSearchQueryFilter(searchQuery));
    },
    [dispatch]
  );

  const handleClassTypeChange = useCallback(
    (classType) => {
      dispatch(setClassTypePreference(classType));
    },
    [dispatch]
  );

  const handleResetFilters = useCallback(() => {
    dispatch(resetCourseFilters());
  }, [dispatch]);

  const handleToggleCompare = useCallback(
    (courseId) => {
      dispatch(toggleCompareCourse(courseId));
    },
    [dispatch]
  );

  const handleClearCompare = useCallback(() => {
    dispatch(clearCompareCourses());
  }, [dispatch]);

  return {
    allCourses,
    filteredCourses,
    status,
    error,
    filters,
    compareIds,
    comparedCourses,
    isLoading: status === 'loading' || status === 'idle',
    hasError: status === 'failed',
    isEmpty: status === 'succeeded' && filteredCourses.length === 0,
    handleRetry,
    handleLevelChange,
    handleSearchChange,
    handleClassTypeChange,
    handleResetFilters,
    handleToggleCompare,
    handleClearCompare,
  };
}
