"use client";

import { useActionState } from "react";

import { saveReview, type ActionState } from "@/app/admin/actions";
import { SelectField, TextAreaField, TextField } from "@/components/admin/fields";
import { FormFeedback, SubmitButton } from "@/components/admin/form-bits";
import { ReviewMediaUploader } from "@/components/admin/review-media-uploader";

export type ReviewFormValues = {
  id: string;
  clientName: string;
  location: string;
  kittenName: string;
  breed: string;
  rating: string;
  content: string;
  mediaUrl: string;
  mediaType: string;
  status: string;
};

export function ReviewForm({ values, folder }: { values: ReviewFormValues; folder: string }) {
  const [state, formAction] = useActionState<ActionState, FormData>(saveReview, { ok: true });
  const errors = state.errors ?? {};

  return (
    <form action={formAction} className="grid gap-3">
      <input type="hidden" name="id" value={values.id} />
      <FormFeedback state={state} />

      <div className="grid gap-3 sm:grid-cols-2">
        <TextField name="clientName" label="Name to publish" defaultValue={values.clientName} required error={errors.clientName} />
        <TextField name="location" label="Location" defaultValue={values.location} />
        <TextField name="kittenName" label="Kitten's name" defaultValue={values.kittenName} />
        <SelectField
          name="breed"
          label="Breed"
          defaultValue={values.breed}
          options={[
            { value: "", label: "Not stated" },
            { value: "devon-rex", label: "Devon Rex" },
            { value: "sphynx", label: "Sphynx" },
          ]}
        />
        <SelectField
          name="rating"
          label="Rating"
          defaultValue={values.rating}
          options={[
            { value: "", label: "No rating" },
            { value: "5", label: "5 — wholehearted" },
            { value: "4", label: "4" },
            { value: "3", label: "3" },
            { value: "2", label: "2" },
            { value: "1", label: "1" },
          ]}
        />
        <SelectField
          name="status"
          label="Visibility"
          defaultValue={values.status}
          options={[
            { value: "pending", label: "Pending (hidden)" },
            { value: "published", label: "Published" },
          ]}
        />
      </div>

      <TextAreaField
        name="content"
        label="The review"
        rows={5}
        defaultValue={values.content}
        required
        hint="Their words, not yours. Trim length only."
        error={errors.content}
      />

      <ReviewMediaUploader folder={folder} initialUrl={values.mediaUrl} initialType={values.mediaType} />

      <div>
        <SubmitButton>{values.id ? "Save the review" : "Add the testimonial"}</SubmitButton>
      </div>
    </form>
  );
}
