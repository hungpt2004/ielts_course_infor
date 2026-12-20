import { useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchReviews,
  selectActiveReviewCourseFilter,
  selectAllReviews,
  selectFilteredReviews,
  selectReviewsError,
  selectReviewsStatus,
  setActiveReviewCourseFilter,
} from '../reviewsSlice';

export function useReviews() {
  const dispatch = useDispatch();
  const allReviews = useSelector(selectAllReviews);
  const filteredReviews = useSelector(selectFilteredReviews);
  const activeCourseFilter = useSelector(selectActiveReviewCourseFilter);
  const status = useSelector(selectReviewsStatus);
  const error = useSelector(selectReviewsError);

  useEffect(() => {
    dispatch(fetchReviews());
  }, [dispatch]);

  const handleFilterChange = useCallback(
    (courseSlug) => {
      dispatch(setActiveReviewCourseFilter(courseSlug));
    },
    [dispatch]
  );

  const handleRetry = useCallback(() => {
    dispatch(fetchReviews({ force: true }));
  }, [dispatch]);

  return {
    allReviews,
    filteredReviews,
    activeCourseFilter,
    status,
    error,
    isLoading: status === 'loading' || status === 'idle',
    hasError: status === 'failed',
    isEmpty: status === 'succeeded' && filteredReviews.length === 0,
    handleFilterChange,
    handleRetry,
  };
}
