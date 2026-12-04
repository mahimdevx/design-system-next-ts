import type { ComponentProps } from "react";

import type { VariantProps } from "@utils/tv";

import { textareaVariants } from "./textarea.styles";

type TextareaProps = ComponentProps<"textarea"> & VariantProps<typeof textareaVariants>;

/*
 * A plain <textarea> with the system's look, for text longer than one line. It needs a
 * name: a Label (htmlFor + id) or aria-label. Link help text or an error with
 * aria-describedby, and set aria-invalid when the value is wrong. size matches Input's,
 * so a textarea lines up with the inputs above and below it.
 */
export function Textarea({ size = "base", className, ...props }: TextareaProps) {
  const textareaClasses = textareaVariants({ size, className });

  return (
    <textarea
      data-slot="textarea"
      data-size={size}
      className={textareaClasses}
      {...props}
    />
  );
}
