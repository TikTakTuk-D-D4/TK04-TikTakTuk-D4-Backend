export function formatError(error: unknown): {
  status: number;
  message: string;
} {
  const err = error as any;

  // PostgreSQL trigger / stored procedure errors usually arrive here.
  if (err?.message) {
    return {
      status: 400,
      message: err.message,
    };
  }

  return {
    status: 500,
    message: "Internal server error",
  };
}