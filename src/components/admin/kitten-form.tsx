"use client";

import { useActionState } from "react";

import { saveKitten, type ActionState } from "@/app/admin/actions";
import { SelectField, TextAreaField, TextField } from "@/components/admin/fields";
import { FormFeedback, SubmitButton } from "@/components/admin/form-bits";
import { PhotoUploader } from "@/components/admin/photo-uploader";

export type KittenFormValues = {
  id: string;
  name: string;
  slug: string;
  sex: string;
  colour: string;
  pattern: string;
  status: string;
  temperament: string;
  notes: string;
  photos: string[];
};

export function KittenForm({
  litterId,
  folder,
  values,
  compact = false,
}: {
  litterId: string;
  folder: string;
  values?: KittenFormValues;
  compact?: boolean;
}) {
  const [state, formAction] = useActionState<ActionState, FormData>(saveKitten, { ok: true });
  const errors = state.errors ?? {};
  const current: KittenFormValues =
    values ?? {
      id: "",
      name: "",
      slug: "",
      sex: "female",
      colour: "",
      pattern: "",
      status: "available",
      temperament: "",
      notes: "",
      photos: [],
    };

  return (
    <form action={formAction} className="grid gap-3">
      <input type="hidden" name="id" value={current.id} />
      <input type="hidden" name="litterId" value={litterId} />
      <FormFeedback state={state} />

      <div className={`grid gap-3 ${compact ? "sm:grid-cols-2" : "sm:grid-cols-2"}`}>
        <TextField name="name" label="Name" defaultValue={current.name} required error={errors.name} />
        <TextField name="slug" label="Slug" defaultValue={current.slug} hint="Leave blank to derive from the name." error={errors.slug} />
        <SelectField
          name="sex"
          label="Sex"
          defaultValue={current.sex}
          options={[
            { value: "female", label: "Female" },
            { value: "male", label: "Male" },
          ]}
        />
        <SelectField
          name="status"
          label="Status"
          defaultValue={current.status}
          options={[
            { value: "available", label: "Available" },
            { value: "under_evaluation", label: "Under evaluation" },
            { value: "reserved", label: "Reserved" },
            { value: "placed", label: "Placed" },
          ]}
        />
        <TextField name="colour" label="Colour" defaultValue={current.colour} required error={errors.colour} />
        <TextField name="pattern" label="Pattern" defaultValue={current.pattern} />
      </div>

      <TextAreaField name="temperament" label="Temperament" rows={2} defaultValue={current.temperament} />
      <TextAreaField name="notes" label="Notes" rows={2} defaultValue={current.notes} />

      <PhotoUploader folder={folder} initialUrls={current.photos} max={4} label="Kitten photos" />

      <div>
        <SubmitButton>{current.id ? "Save kitten" : "Add kitten"}</SubmitButton>
      </div>
    </form>
  );
}
