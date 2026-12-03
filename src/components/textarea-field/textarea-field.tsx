import { useId, type ComponentProps, type ReactNode } from "react";

import { Label } from "@components/label";
import { Textarea } from "@components/textarea";

import { textareaFieldVariants } from "./textarea-field.styles";

const slots = textareaFieldVariants();

type TextareaFieldProps = ComponentProps<typeof Textarea> & {
  // Required: a field without a visible label is a guessing game
  label: ReactNode;
  // Help text under the textarea, read after the label
  description?: ReactNode;
  // Shown under the textarea; marks it invalid. Move focus to the first invalid field (or
  // an error summary) on submit, so screen reader users hear about it
  error?: ReactNode;
};

/*
 * A labelled textarea with help text and an error, wired like TextField: the label names
 * it, the description and error describe it (aria-describedby), and an error sets
 * aria-invalid. A server component: useId works without "use client".
 * className styles the wrapper; the other props go to the textarea. Pass an id for a field
 * in a layout (server useId ids restart at each client-side navigation).
 */
export function TextareaField({
  label,
  description,
  error,
  id,
  className,
  "aria-describedby": describedBy,
  "aria-invalid": ariaInvalid,
  ...props
}: TextareaFieldProps) {
  const generatedId = useId();
  const textareaId = id ?? generatedId;
  const descriptionId = description ? `${textareaId}-description` : undefined;
  const errorId = error ? `${textareaId}-error` : undefined;
  const describedByIds =
    [descriptionId, errorId, describedBy].filter(Boolean).join(" ") || undefined;

  return (
    <div data-slot="textarea-field" className={slots.root({ className })}>
      <Label htmlFor={textareaId} className={slots.label()}>
        {label}
      </Label>
      <Textarea
        id={textareaId}
        aria-describedby={describedByIds}
        aria-invalid={error ? true : ariaInvalid}
        {...props}
      />
      {description && (
        <p
          id={descriptionId}
          data-slot="textarea-field-description"
          className={slots.description()}
        >
          {description}
        </p>
      )}
      {error && (
        <p id={errorId} data-slot="textarea-field-error" className={slots.error()}>
          {error}
        </p>
      )}
    </div>
  );
}
