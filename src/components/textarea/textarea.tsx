import type { ComponentProps } from "react";

import { textareaVariants } from "./textarea.styles";

/*
 * A plain <textarea> with the system's look, for text longer than one line. It needs a
 * name: a Label (htmlFor + id) or aria-label. Link help text or an error with
 * aria-describedby, and set aria-invalid when the value is wrong.
 */
export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  const textareaClasses = textareaVariants({ className });

  return <textarea data-slot="textarea" className={textareaClasses} {...props} />;
}
