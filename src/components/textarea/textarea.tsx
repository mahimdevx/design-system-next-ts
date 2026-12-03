import type { ComponentProps } from "react";

import { textareaVariants } from "./textarea.styles";

/*
 * A plain <textarea> with the system's look, for text longer than one line. It needs a
 * name: a Label (htmlFor + id) or aria-label. For a label, help text and an error wired up
 * for you, use TextareaField.
 */
export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  const textareaClasses = textareaVariants({ className });

  return <textarea data-slot="textarea" className={textareaClasses} {...props} />;
}
