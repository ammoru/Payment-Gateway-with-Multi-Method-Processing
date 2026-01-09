export class AppError extends Error {
  constructor(code, description, status = 400) {
    super(description);
    this.code = code;
    this.description = description;
    this.status = status;
  }
}

export const createError = (code, description, status = 400) => {
  return new AppError(code, description, status);
};
