import type { ReactNode } from "react";

const baseInput =
  "w-full border border-stone bg-ivory px-3 py-2 text-[0.875rem] text-espresso transition-colors placeholder:text-espresso-muted/80 focus:border-plum focus:outline-none";

const label = "mb-1.5 block text-[0.6875rem] uppercase tracking-[0.16em] text-espresso-muted";

export function TextField({
  name,
  label: text,
  defaultValue = "",
  placeholder,
  type = "text",
  required,
  hint,
  error,
  autoComplete,
}: {
  name: string;
  label: string;
  defaultValue?: string;
  placeholder?: string;
  type?: string;
  required?: boolean;
  hint?: string;
  error?: string;
  autoComplete?: string;
}) {
  return (
    <div>
      <label className={label} htmlFor={`f-${name}`}>
        {text}
        {required ? <span className="text-rose-ink"> *</span> : null}
      </label>
      <input
        id={`f-${name}`}
        name={name}
        type={type}
        defaultValue={defaultValue}
        placeholder={placeholder}
        required={required}
        autoComplete={autoComplete}
        className={baseInput}
        aria-invalid={error ? true : undefined}
      />
      {hint ? <p className="mt-1 text-[0.75rem] leading-relaxed text-espresso-muted">{hint}</p> : null}
      {error ? <p className="mt-1 text-[0.75rem] text-rose-ink">{error}</p> : null}
    </div>
  );
}

export function TextAreaField({
  name,
  label: text,
  defaultValue = "",
  placeholder,
  rows = 4,
  hint,
  error,
  required,
}: {
  name: string;
  label: string;
  defaultValue?: string;
  placeholder?: string;
  rows?: number;
  hint?: string;
  error?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className={label} htmlFor={`f-${name}`}>
        {text}
        {required ? <span className="text-rose-ink"> *</span> : null}
      </label>
      <textarea
        id={`f-${name}`}
        name={name}
        rows={rows}
        defaultValue={defaultValue}
        placeholder={placeholder}
        required={required}
        className={`${baseInput} font-sans`}
        aria-invalid={error ? true : undefined}
      />
      {hint ? <p className="mt-1 text-[0.75rem] leading-relaxed text-espresso-muted">{hint}</p> : null}
      {error ? <p className="mt-1 text-[0.75rem] text-rose-ink">{error}</p> : null}
    </div>
  );
}

export function SelectField({
  name,
  label: text,
  defaultValue,
  options,
  hint,
  error,
  required,
}: {
  name: string;
  label: string;
  defaultValue?: string;
  options: { value: string; label: string }[];
  hint?: string;
  error?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label className={label} htmlFor={`f-${name}`}>
        {text}
        {required ? <span className="text-rose-ink"> *</span> : null}
      </label>
      <select
        id={`f-${name}`}
        name={name}
        defaultValue={defaultValue}
        required={required}
        className={baseInput}
        aria-invalid={error ? true : undefined}
      >
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
      {hint ? <p className="mt-1 text-[0.75rem] leading-relaxed text-espresso-muted">{hint}</p> : null}
      {error ? <p className="mt-1 text-[0.75rem] text-rose-ink">{error}</p> : null}
    </div>
  );
}

export function CheckboxField({
  name,
  label: text,
  defaultChecked,
  hint,
}: {
  name: string;
  label: string;
  defaultChecked?: boolean;
  hint?: string;
}) {
  return (
    <label className="flex items-start gap-2.5 text-[0.875rem] leading-relaxed text-espresso-soft">
      <input
        type="checkbox"
        name={name}
        defaultChecked={defaultChecked}
        className="mt-0.5 h-4 w-4 shrink-0 accent-[#5c3d4e]"
      />
      <span>
        {text}
        {hint ? <span className="mt-0.5 block text-[0.75rem] text-espresso-muted">{hint}</span> : null}
      </span>
    </label>
  );
}

export function FormSection({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="border border-stone bg-ivory p-5 sm:p-6">
      <h2 className="font-display text-[1.15rem] leading-tight text-espresso">{title}</h2>
      {description ? (
        <p className="mt-1.5 text-[0.8125rem] leading-relaxed text-espresso-muted">{description}</p>
      ) : null}
      <div className="mt-4 grid gap-4">{children}</div>
    </section>
  );
}
