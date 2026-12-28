export class ApiError extends Error {
  readonly code: string;
  readonly status: number;

  constructor(status: number, message: string, code: string) {
    super(message);
    this.code = code;
    this.status = status;
  }

  toResponse() {
    return Response.json(
      {
        error: {
          message: this.message,
          code: this.code,
        },
      },
      {
        status: this.status,
      },
    );
  }
}
