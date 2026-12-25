"use client";

import { useActionState } from "react";

import { saveCat, type ActionState } from "@/app/admin/actions";
import { CheckboxField, FormSection, SelectField, TextAreaField, TextField } from "@/components/admin/fields";
import { FileUploader } from "@/components/admin/file-uploader";
import { FormFeedback, SubmitButton } from "@/components/admin/form-bits";
import { PhotoUploader } from "@/components/admin/photo-uploader";

export type CatFormValues = {
  id: string;
  callName: string;
  registeredName: string;
  slug: string;
  breed: string;
  role: string;
  birthdate: string;
  colour: string;
  pattern: string;
  eyeColour: string;
  weight: string;
  titles: string;
  tica: string;
  cfa: string;
  summary: string;
  personality: string;
  traits: string;
  hcmScanDate: string;
  hcmResult: string;
  hcmDetail: string;
  felvStatus: string;
  felvDate: string;
  healthPdfUrl: string;
  photos: string[];
  isFeatured: boolean;
  sortOrder: string;
};

export function CatForm({ values }: { values: CatFormValues }) {
  const [state, formAction] = useActionState<ActionState, FormData>(saveCat, { ok: true });
  const errors = state.errors ?? {};

  return (
    <form action={formAction} className="grid gap-4 lg:grid-cols-2">
      <input type="hidden" name="id" value={values.id} />

      <div className="lg:col-span-2">
        <FormFeedback state={state} />
      </div>

      <FormSection title="Identity" description="What the site shows, and what the registry knows.">
        <TextField
          name="callName"
          label="Call name"
          defaultValue={values.callName}
          placeholder="Nova"
          required
          error={errors.callName}
        />
        <TextField
          name="registeredName"
          label="Registered name"
          defaultValue={values.registeredName}
          placeholder="Velvet Pixie Nova of the Night"
          required
          error={errors.registeredName}
        />
        <TextField
          name="slug"
          label="URL slug"
          defaultValue={values.slug}
          placeholder="nova"
          hint="Lowercase letters and hyphens. /kings-and-queens/nova"
          required
          error={errors.slug}
        />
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
            name="role"
            label="Role"
            defaultValue={values.role}
            options={[
              { value: "king", label: "King (sire)" },
              { value: "queen", label: "Queen (dam)" },
            ]}
          />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <TextField name="birthdate" label="Born" type="date" defaultValue={values.birthdate} required error={errors.birthdate} />
          <TextField name="weight" label="Weight (kg)" defaultValue={values.weight} placeholder="3.4" />
        </div>
        <div className="grid grid-cols-2 gap-3">
          <TextField name="colour" label="Colour" defaultValue={values.colour} required error={errors.colour} />
          <TextField name="pattern" label="Pattern" defaultValue={values.pattern} placeholder="Solid" />
        </div>
        <TextField name="eyeColour" label="Eye colour" defaultValue={values.eyeColour} />
        <TextField
          name="titles"
          label="Titles"
          defaultValue={values.titles}
          placeholder="TICA CH, CFA GC"
          hint="Comma separated."
        />
        <div className="grid grid-cols-2 gap-3">
          <TextField name="tica" label="TICA registration" defaultValue={values.tica} />
          <TextField name="cfa" label="CFA registration" defaultValue={values.cfa} />
        </div>
      </FormSection>

      <FormSection title="Story" description="Written in the breeder's voice. Plain prose, no sales copy.">
        <TextAreaField name="summary" label="Short summary" rows={3} defaultValue={values.summary} />
        <TextAreaField name="personality" label="Temperament" rows={5} defaultValue={values.personality} />
        <TextAreaField
          name="traits"
          label="Trait list"
          rows={4}
          defaultValue={values.traits}
          hint="One per line, as Label | Value — e.g. Coat | Curly, close-lying"
        />
      </FormSection>

      <FormSection
        title="Health screening"
        description="Only record what a vet or lab has actually reported. Pending is a valid answer."
      >
        <div className="grid grid-cols-2 gap-3">
          <TextField name="hcmScanDate" label="HCM scan date" type="date" defaultValue={values.hcmScanDate} />
          <SelectField
            name="hcmResult"
            label="HCM result"
            defaultValue={values.hcmResult || "pending"}
            options={[
              { value: "clear", label: "Clear" },
              { value: "pending", label: "Pending" },
              { value: "affected", label: "Affected" },
            ]}
          />
        </div>
        <TextField name="hcmDetail" label="HCM detail" defaultValue={values.hcmDetail} placeholder="Cardiologist, clinic, finding" />
        <div className="grid grid-cols-2 gap-3">
          <TextField name="felvStatus" label="FeLV / FiV status" defaultValue={values.felvStatus} placeholder="Negative" />
          <TextField name="felvDate" label="Tested on" type="date" defaultValue={values.felvDate} />
        </div>
        <FileUploader
          name="healthPdfUrl"
          folder={`cats/${values.slug || "new"}`}
          kind="pdf"
          initialUrl={values.healthPdfUrl}
          label="HCM / DNA report (PDF)"
        />
      </FormSection>

      <FormSection
        title="Photography"
        description="Each photo is watermarked and converted to WebP before it is stored."
      >
        <PhotoUploader folder={`cats/${values.slug || "new"}`} initialUrls={values.photos} max={6} />
        <div className="grid grid-cols-2 gap-3">
          <TextField name="sortOrder" label="Sort order" defaultValue={values.sortOrder} hint="Lower shows first." />
          <div className="flex items-end pb-2">
            <CheckboxField name="isFeatured" label="Feature on the home page" defaultChecked={values.isFeatured} />
          </div>
        </div>
      </FormSection>

      <div className="flex flex-wrap items-center gap-3 lg:col-span-2">
        <SubmitButton>{values.id ? "Save changes" : "Add this cat"}</SubmitButton>
        <p className="text-[0.8125rem] text-espresso-muted">
          Saving publishes immediately — the site reads straight from these records.
        </p>
      </div>
    </form>
  );
}
