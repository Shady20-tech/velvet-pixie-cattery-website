export type AuthState = {
  status: "idle" | "error" | "sent";
  message?: string;
  field?: "email" | "password";
};

export const initialAuthState: AuthState = { status: "idle" };
