import { useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  fetchPoliciesAndTuition,
  selectClassroomRules,
  selectCoursePolicies,
  selectPoliciesError,
  selectPoliciesStatus,
  selectTuitionInfo,
} from '../policiesSlice';

export function usePolicies() {
  const dispatch = useDispatch();
  const coursePolicies = useSelector(selectCoursePolicies);
  const classroomRules = useSelector(selectClassroomRules);
  const tuitionInfo = useSelector(selectTuitionInfo);
  const status = useSelector(selectPoliciesStatus);
  const error = useSelector(selectPoliciesError);

  useEffect(() => {
    dispatch(fetchPoliciesAndTuition());
  }, [dispatch]);

  const handleRetry = useCallback(() => {
    dispatch(fetchPoliciesAndTuition({ force: true }));
  }, [dispatch]);

  return {
    coursePolicies,
    classroomRules,
    tuitionInfo,
    status,
    error,
    isLoading: status === 'loading' || status === 'idle',
    hasError: status === 'failed',
    isEmpty:
      status === 'succeeded' &&
      coursePolicies.length === 0 &&
      classroomRules.length === 0,
    handleRetry,
  };
}
