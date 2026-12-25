"use client";

import { useActionState } from "react";

import { saveGuide, type ActionState } from "@/app/admin/actions";
import { CheckboxField, FormSection, SelectField, TextAreaField, TextField } from "@/components/admin/fields";
import { FileUploader } from "@/components/admin/file-uploader";
import { FormFeedback, SubmitButton } from "@/components/admin/form-bits";

export type GuideFormValues = {
  id: string;
  title: string;
  slug: string;
  breed: string;
  category: string;
  excerpt: string;
  content: string;
  coverUrl: string;
  readTime: string;
  vetReviewed: boolean;
  published: boolean;
  sortOrder: string;
};

export function GuideForm({ values }: { values: GuideFormValues }) {
  const [state, formAction] = useActionState<ActionState, FormData>(saveGuide, { ok: true });
  const errors = state.errors ?? {};

  return (
    <form action={formAction} className="grid gap-4">
      <input type="hidden" name="id" value={values.id} />
      <FormFeedback state={state} />

      <FormSection title="Guide" description="Markdown-lite: blank lines separate paragraphs, ## for a heading.">
        <TextField name="title" label="Title" defaultValue={values.title} required error={errors.title} />
        <div className="grid gap-3 sm:grid-cols-2">
          <TextField
            name="slug"
            label="Slug"
            defaultValue={values.slug}
            hint="Leave blank to derive from the title."
            error={errors.slug}
          />
          <SelectField
            name="breed"
            label="Breed"
            defaultValue={values.breed}
            options={[
              { value: "", label: "Both breeds" },
              { value: "devon-rex", label: "Devon Rex" },
              { value: "sphynx", label: "Sphynx" },
            ]}
          />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <TextField name="category" label="Category" defaultValue={values.category} placeholder="Skin & coat" />
          <TextField name="readTime" label="Read time" defaultValue={values.readTime} placeholder="6 min read" />
        </div>
        <TextAreaField name="excerpt" label="Excerpt" rows={3} defaultValue={values.excerpt} />
        <TextAreaField
          name="content"
          label="Body"
          rows={16}
          defaultValue={values.content}
          required
          hint="At least a paragraph. Written for adopters, checked by a vet where it makes a health claim."
          error={errors.content}
        />
      </FormSection>

      <FormSection title="Presentation">
        <FileUploader
          name="coverUrl"
          folder={`guides/${values.slug || "new"}`}
          kind="cover"
          initialUrl={values.coverUrl}
          label="Cover photo"
        />
        <TextField name="sortOrder" label="Sort order" defaultValue={values.sortOrder} hint="Lower shows first." />
        <CheckboxField
          name="vetReviewed"
          label="A vet has reviewed this guide"
          defaultChecked={values.vetReviewed}
        />
        <CheckboxField
          name="publish"
          label="Published"
          defaultChecked={values.published}
          hint="Unpublishing hides it from the site without deleting it."
        />
      </FormSection>

      <div>
        <SubmitButton>{values.id ? "Save the guide" : "Create the guide"}</SubmitButton>
      </div>
    </form>
  );
}
