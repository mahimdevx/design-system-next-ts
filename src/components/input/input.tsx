import type { ComponentProps } from "react";

import type { VariantProps } from "@utils/tv";

import { inputVariants } from "./input.styles";

// Text-entry types only; checkbox, radio and the like get their own components.
// number is for quantities: codes and card numbers use type="text" inputMode="numeric".
// Exported for reuse; a list makes type errors show the allowed values
export const inputTypes = [
  "text",
  "email",
  "password",
  "search",
  "tel",
  "url",
  "number"
] as const;

// size is the look (sm-xl, like Button), not the native character-width attribute
type InputProps = Omit<ComponentProps<"input">, "size" | "type"> &
  VariantProps<typeof inputVariants> & {
    /**
     * The kind of value: picks the phone keyboard and autofill. Defaults to `text`, written
     * out (like Button's type) so [type="text"] selectors match every field.
     */
    type?: (typeof inputTypes)[number];
  };

/*
 * A plain <input> with the system's look. It needs a name: a Label (htmlFor + id) or
 * aria-label. Link help text or an error with aria-describedby, and set aria-invalid
 * when the value is wrong.
 */
export function Input({ type = "text", size = "base", className, ...props }: InputProps) {
  const inputClasses = inputVariants({ size, className });

  return (
    <input
      type={type}
      data-slot="input"
      data-size={size}
      className={inputClasses}
      {...props}
    />
  );
}
