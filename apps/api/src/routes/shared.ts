export const ok = <T>(data: T) => ({ data, error: null as null });

export const error = (code: string, message: string) => ({
  data: null,
  error: {
    code,
    message,
  },
});