import { useCallback, useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import {
  closeRegistrationModal,
  openRegistrationModal,
  selectIsRegistrationModalOpen,
  selectLastSubmission,
  selectPreselectedClassType,
  selectPreselectedCourseId,
  selectRegistrationError,
  selectRegistrationStatus,
  selectSelectedDiscountType,
  setSelectedDiscountType,
  submitConsultation,
} from '../registrationSlice';
import { selectAllCourses } from '../../courses/coursesSlice';
import { BRAND_CONFIG, CLASS_TYPES } from '../../../constants/brandConfig';
import { calculateTuitionSummary } from '../../../utils/formatCurrency';
import { validateRegistrationForm } from '../../../utils/validators';

export function useRegistrationModal() {
  const dispatch = useDispatch();
  const isOpen = useSelector(selectIsRegistrationModalOpen);
  const preselectedCourseId = useSelector(selectPreselectedCourseId);
  const preselectedClassType = useSelector(selectPreselectedClassType);
  const selectedDiscountType = useSelector(selectSelectedDiscountType);
  const status = useSelector(selectRegistrationStatus);
  const error = useSelector(selectRegistrationError);
  const lastSubmission = useSelector(selectLastSubmission);
  const courses = useSelector(selectAllCourses);

  const [formValues, setFormValues] = useState({
    fullName: '',
    phone: '',
    facebookLink: '',
    courseId: preselectedCourseId,
    classType: preselectedClassType,
    currentLevelNote: '',
  });

  const [formErrors, setFormErrors] = useState({});

  useEffect(() => {
    if (isOpen) {
      setFormValues((prev) => ({
        ...prev,
        courseId: preselectedCourseId || courses[0]?.id || 'course-beginner',
        classType: preselectedClassType || CLASS_TYPES.GROUP,
      }));
      setFormErrors({});
    }
  }, [isOpen, preselectedCourseId, preselectedClassType, courses]);

  const selectedCourse =
    courses.find((item) => item.id === formValues.courseId) || courses[0] || null;

  const basePrice = selectedCourse
    ? formValues.classType === CLASS_TYPES.PRIVATE
      ? selectedCourse.privatePrice
      : selectedCourse.groupPrice
    : 0;

  const tuitionSummary = calculateTuitionSummary(
    basePrice,
    selectedDiscountType,
    BRAND_CONFIG.TUITION_DISCOUNT_AMOUNT
  );

  const handleOpen = useCallback(
    (payload) => {
      dispatch(openRegistrationModal(payload));
    },
    [dispatch]
  );

  const handleClose = useCallback(() => {
    dispatch(closeRegistrationModal());
  }, [dispatch]);

  const handleFieldChange = useCallback((fieldName, value) => {
    setFormValues((prev) => ({ ...prev, [fieldName]: value }));
    setFormErrors((prev) => {
      if (!prev[fieldName]) {
        return prev;
      }
      const nextErrors = { ...prev };
      delete nextErrors[fieldName];
      return nextErrors;
    });
  }, []);

  const handleDiscountChange = useCallback(
    (discountType) => {
      dispatch(setSelectedDiscountType(discountType));
    },
    [dispatch]
  );

  const handleSubmit = useCallback(
    (event) => {
      event.preventDefault();
      const validationErrors = validateRegistrationForm(formValues);
      if (Object.keys(validationErrors).length > 0) {
        setFormErrors(validationErrors);
        return;
      }

      dispatch(
        submitConsultation({
          ...formValues,
          courseName: selectedCourse?.name || '',
          discountType: selectedDiscountType,
          estimatedFinalPrice: tuitionSummary.finalPrice,
        })
      );
    },
    [dispatch, formValues, selectedCourse, selectedDiscountType, tuitionSummary.finalPrice]
  );

  return {
    isOpen,
    courses,
    selectedCourse,
    formValues,
    formErrors,
    selectedDiscountType,
    tuitionSummary,
    status,
    error,
    lastSubmission,
    isSubmitting: status === 'loading',
    isSucceeded: status === 'succeeded',
    hasError: status === 'failed',
    handleOpen,
    handleClose,
    handleFieldChange,
    handleDiscountChange,
    handleSubmit,
  };
}
