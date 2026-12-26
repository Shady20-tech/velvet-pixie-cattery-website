"use client";

import { useActionState } from "react";

import { saveLitter, type ActionState } from "@/app/admin/actions";
import { FormSection, SelectField, TextAreaField, TextField } from "@/components/admin/fields";
import { FormFeedback, SubmitButton } from "@/components/admin/form-bits";
import { PhotoUploader } from "@/components/admin/photo-uploader";

export type ParentOption = { id: string; label: string };

export type LitterFormValues = {
  id: string;
  title: string;
  breed: string;
  birthdate: string;
  sireId: string;
  damId: string;
  status: string;
  description: string;
  goHomeFrom: string;
  photos: string[];
  sortOrder: string;
};

export function LitterForm({
  values,
  kings,
  queens,
}: {
  values: LitterFormValues;
  kings: ParentOption[];
  queens: ParentOption[];
}) {
  const [state, formAction] = useActionState<ActionState, FormData>(saveLitter, { ok: true });
  const errors = state.errors ?? {};

  return (
    <form action={formAction} className="grid gap-4">
      <input type="hidden" name="id" value={values.id} />
      <FormFeedback state={state} />

      <FormSection title="Litter" description="One row per litter. Kittens are added underneath.">
        <TextField name="title" label="Title" defaultValue={values.title} placeholder="Spring 2027 — Devon Rex" required error={errors.title} />
        <div className="grid grid-cols-2 gap-3">
          <SelectField
            name="breed"
            label="Breed"
            defaultValue={values.breed}
            options={[
              { value: "devon-rex", label: "Devon Rex" },
              { value: "sphynx", label: "Sphynx" },
            ]}
          />
          <SelectField
            name="status"
            label="Where it sits"
            defaultValue={values.status}
            options={[
              { value: "current", label: "Current (nursery)" },
              { value: "past", label: "Past (archive)" },
              { value: "planned", label: "Planned" },
            ]}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <TextField name="birthdate" label="Born" type="date" defaultValue={values.birthdate} required error={errors.birthdate} />
          <TextField name="goHomeFrom" label="Go-home from" type="date" defaultValue={values.goHomeFrom} />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <SelectField
            name="sireId"
            label="Sire (king)"
            defaultValue={values.sireId}
            options={[{ value: "", label: "Not recorded" }, ...kings.map((king) => ({ value: king.id, label: king.label }))]}
          />
          <SelectField
            name="damId"
            label="Dam (queen)"
            defaultValue={values.damId}
            options={[{ value: "", label: "Not recorded" }, ...queens.map((queen) => ({ value: queen.id, label: queen.label }))]}
          />
        </div>
        <TextAreaField name="description" label="Notes for the site" rows={4} defaultValue={values.description} />
        <TextField name="sortOrder" label="Sort order" defaultValue={values.sortOrder} hint="Lower shows first." />
      </FormSection>

      <FormSection
        title="Litter photos"
        description="The nursery shot, the pile of kittens, the first week. The first photo leads."
      >
        <PhotoUploader
          folder={`litters/${values.id || "new"}`}
          initialUrls={values.photos}
          max={8}
          label="Photos of this litter"
          hint="Watermarked on this device, then saved at 1600px wide. Add as many as you like, up to eight."
        />
      </FormSection>

      <div className="flex flex-wrap items-center gap-3">
        <SubmitButton>{values.id ? "Save the litter" : "Create the litter"}</SubmitButton>
        <p className="text-[0.8125rem] text-espresso-muted">
          Status controls whether it appears under Available Kittens or Past Litters.
        </p>
      </div>
    </form>
  );
}
