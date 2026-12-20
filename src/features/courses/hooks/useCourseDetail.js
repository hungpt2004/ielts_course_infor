import { useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  clearSelectedCourse,
  fetchCourseBySlug,
  fetchCourses,
  selectAllCourses,
  selectCourseDetailStatus,
  selectCourseFilters,
  selectCoursesError,
  selectSelectedCourse,
  setClassTypePreference,
} from '../coursesSlice';

export function useCourseDetail(slug) {
  const dispatch = useDispatch();
  const course = useSelector(selectSelectedCourse);
  const allCourses = useSelector(selectAllCourses);
  const detailStatus = useSelector(selectCourseDetailStatus);
  const error = useSelector(selectCoursesError);
  const { classType } = useSelector(selectCourseFilters);

  useEffect(() => {
    dispatch(fetchCourses());
  }, [dispatch]);

  useEffect(() => {
    if (!slug) {
      return undefined;
    }
    const detailPromise = dispatch(fetchCourseBySlug(slug));

    return () => {
      detailPromise.abort();
      dispatch(clearSelectedCourse());
    };
  }, [dispatch, slug]);

  const handleRetry = useCallback(() => {
    if (slug) {
      dispatch(fetchCourseBySlug(slug));
    }
  }, [dispatch, slug]);

  const handleClassTypeChange = useCallback(
    (nextType) => {
      dispatch(setClassTypePreference(nextType));
    },
    [dispatch]
  );

  const nextCourse = course
    ? allCourses.find((item) => item.order === course.order + 1) || null
    : null;

  const previousCourse = course
    ? allCourses.find((item) => item.order === course.order - 1) || null
    : null;

  return {
    course,
    allCourses,
    nextCourse,
    previousCourse,
    classType,
    detailStatus,
    error,
    isLoading: detailStatus === 'loading' || detailStatus === 'idle',
    hasError: detailStatus === 'failed',
    isEmpty: detailStatus === 'succeeded' && !course,
    handleRetry,
    handleClassTypeChange,
  };
}
