export interface ProblemDetails {
  type?: string;
  title?: string;
  status?: number;
  detail?: string;
  instance?: string;

  errors?: Record<string, string[]>;
}

export class ApiError extends Error {
  public readonly status: number;

  public readonly problem?: ProblemDetails;

  public constructor(status: number, message: string, problem?: ProblemDetails) {
    super(message);

    this.name = 'ApiError';
    this.status = status;
    this.problem = problem;
  }
}
