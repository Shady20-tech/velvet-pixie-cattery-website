"use client";

import { useActionState } from "react";

import type { ActionState } from "@/app/admin/actions";

import { ConfirmSubmit, FormFeedback } from "./form-bits";

export function DangerForm({
  action,
  id,
  label,
  message,
  variant = "danger",
}: {
  action: (state: ActionState, formData: FormData) => Promise<ActionState>;
  id: string;
  label: string;
  message: string;
  variant?: "primary" | "quiet" | "danger";
}) {
  const [state, formAction] = useActionState(action, { ok: true } as ActionState);

  return (
    <form action={formAction} className="grid gap-2">
      <input type="hidden" name="id" value={id} />
      <ConfirmSubmit message={message} variant={variant}>
        {label}
      </ConfirmSubmit>
      <FormFeedback state={state} />
    </form>
  );
}
