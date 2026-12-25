"use client";

import { useActionState } from "react";

import type { ActionState } from "@/app/admin/actions";

import { FormFeedback } from "./form-bits";

type Option = { value: string; label: string };

export function StatusControl({
  action,
  id,
  field,
  current,
  options,
  legend,
}: {
  action: (state: ActionState, formData: FormData) => Promise<ActionState>;
  id: string;
  field: string;
  current: string;
  options: Option[];
  legend?: string;
}) {
  const [state, formAction, pending] = useActionState(action, { ok: true } as ActionState);

  return (
    <form action={formAction} className="flex flex-wrap items-center gap-1.5">
      <input type="hidden" name="id" value={id} />
      {legend ? <span className="mr-1 text-[0.6875rem] uppercase tracking-[0.16em] text-espresso-muted">{legend}</span> : null}
      {options.map((option) => {
        const active = option.value === current;
        return (
          <button
            key={option.value}
            type="submit"
            name={field}
            value={option.value}
            disabled={pending || active}
            aria-pressed={active}
            className={`rounded-[2px] border px-2.5 py-1.5 text-[0.6875rem] uppercase tracking-[0.14em] transition-colors ${
              active
                ? "border-plum bg-plum text-ivory"
                : "border-stone-deep text-espresso-muted hover:border-plum hover:text-plum disabled:opacity-50"
            }`}
          >
            {option.label}
          </button>
        );
      })}
      <span className="sr-only" aria-live="polite">
        {pending ? "Updating" : state.message ?? ""}
      </span>
      <div className="w-full">
        <FormFeedback state={state} />
      </div>
    </form>
  );
}
