const PHONE_REGEX = /^(0|\+84)[0-9]{9,10}$/;

/**
 * Validate consultation registration form fields.
 * @param {{ fullName: string, phone: string, courseId: string, facebookLink: string }} values
 * @returns {Record<string, string>}
 */
export function validateRegistrationForm(values) {
  const errors = {};

  if (!values.fullName || values.fullName.trim().length < 2) {
    errors.fullName = 'Vui lòng nhập họ và tên tối thiểu 2 ký tự.';
  }

  const normalizedPhone = (values.phone || '').replace(/\s+/g, '');
  if (!normalizedPhone) {
    errors.phone = 'Vui lòng nhập số điện thoại liên hệ.';
  } else if (!PHONE_REGEX.test(normalizedPhone)) {
    errors.phone = 'Số điện thoại chưa đúng định dạng Việt Nam (10–11 chữ số).';
  }

  if (!values.courseId) {
    errors.courseId = 'Vui lòng chọn khóa học bạn muốn tham khảo.';
  }

  if (
    values.facebookLink &&
    values.facebookLink.trim() !== '' &&
    !/^https?:\/\/.+/i.test(values.facebookLink.trim())
  ) {
    errors.facebookLink = 'Đường dẫn Facebook cần bắt đầu bằng http:// hoặc https://.';
  }

  return errors;
}
