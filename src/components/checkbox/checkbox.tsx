import type { ComponentProps } from "react";

import { Check, Minus } from "lucide-react";

import { Icon } from "@components/icon";

import { checkboxVariants } from "./checkbox.styles";

const { root, input, check, indeterminate } = checkboxVariants();

// type is always checkbox; className places the box (its wrapper)
type CheckboxProps = Omit<ComponentProps<"input">, "type">;

/*
 * A native checkbox with the system's look: it posts with its form, Space toggles it, and
 * a Label (htmlFor + id, or wrapping it) toggles it too. A server component: the marks are
 * shown by CSS from the input's own state. Group related checkboxes in a <fieldset> with a
 * <legend>. 16px, like most systems: it meets WCAG 2.5.8 because nothing else clickable
 * sits within 24px of it (its label toggles the same box).
 */
export function Checkbox({ className, ...props }: CheckboxProps) {
  return (
    <span data-slot="checkbox" className={root({ className })}>
      <input type="checkbox" className={input()} {...props} />
      <Icon as={Check} strokeWidth={3} className={check()} />
      <Icon as={Minus} strokeWidth={3} className={indeterminate()} />
    </span>
  );
}
