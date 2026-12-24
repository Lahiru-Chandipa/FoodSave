
export class ApiError extends Error {
  public readonly statusCode: number;
  public readonly isOperational: boolean;

  constructor(
    statusCode: number,
    message: string,
    isOperational = true,
  ) {
    super(message);

    this.name = "ApiError";
    this.statusCode = statusCode;
    this.isOperational = isOperational;

    // Maintain the correct prototype chain.
    Object.setPrototypeOf(this, new.target.prototype);
  }
}
