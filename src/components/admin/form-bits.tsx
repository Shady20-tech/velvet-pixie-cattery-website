"use client";

import { useFormStatus } from "react-dom";

import type { ActionState } from "@/app/admin/actions";

export function SubmitButton({
  children,
  pendingLabel = "Saving…",
  variant = "primary",
  className = "",
}: {
  children: React.ReactNode;
  pendingLabel?: string;
  variant?: "primary" | "quiet" | "danger";
  className?: string;
}) {
  const { pending } = useFormStatus();

  const styles =
    variant === "primary"
      ? "bg-plum text-ivory hover:bg-plum-deep"
      : variant === "danger"
        ? "border border-rose-ink/50 text-rose-ink hover:bg-blush/50"
        : "border border-stone-deep text-espresso hover:border-plum hover:text-plum";

  return (
    <button
      type="submit"
      disabled={pending}
      className={`inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-[2px] px-5 py-2.5 text-[0.75rem] font-medium uppercase tracking-[0.16em] transition-colors disabled:cursor-not-allowed disabled:opacity-60 ${styles} ${className}`}
    >
      {pending ? pendingLabel : children}
    </button>
  );
}

export function ConfirmSubmit({
  children,
  message,
  variant = "danger",
}: {
  children: React.ReactNode;
  message: string;
  variant?: "primary" | "quiet" | "danger";
}) {
  return (
    <span onClick={(event) => { if (!window.confirm(message)) event.preventDefault(); }}>
      <SubmitButton variant={variant}>{children}</SubmitButton>
    </span>
  );
}

export function FormFeedback({ state }: { state: ActionState }) {
  if (state.ok && state.message) {
    return (
      <p role="status" className="border-l-2 border-sage-ink bg-sage/30 px-3 py-2 text-[0.8125rem] text-sage-ink">
        {state.message}
      </p>
    );
  }

  if (!state.ok && state.message) {
    return (
      <p role="alert" className="border-l-2 border-rose-ink bg-blush/40 px-3 py-2 text-[0.8125rem] text-rose-ink">
        {state.message}
      </p>
    );
  }

  return null;
}

export function FieldError({ message }: { message?: string }) {
  if (!message) return null;
  return <p className="mt-1 text-[0.75rem] text-rose-ink">{message}</p>;
}
