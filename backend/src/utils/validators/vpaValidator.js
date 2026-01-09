export const validateVPA = (vpa) => {
  // Pattern: ^[a-zA-Z0-9._-]+@[a-zA-Z0-9]+$
  const vpaRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9]+$/;
  return vpaRegex.test(vpa);
};

export default validateVPA;
