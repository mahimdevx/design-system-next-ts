import type { ComponentProps } from "react";

import { ChevronDown } from "lucide-react";

import type { VariantProps } from "@utils/tv";

import { Icon } from "@components/icon";

import { selectVariants } from "./select.styles";

const { root, select, chevron } = selectVariants();

// size is the look (sm-xl, like Input), not the native visible-rows attribute. No
// multiple: several choices are a group of Checkboxes. className places the field (its
// wrapper), like Checkbox
type SelectProps = Omit<ComponentProps<"select">, "size" | "multiple"> &
  VariantProps<typeof selectVariants>;

/*
 * A native <select> with Input's look: the browser's own list opens (the phone picker on
 * touch screens), it posts with its form and has the keyboard and typeahead built in. A
 * server component. Children are plain <option> and <optgroup> elements; for a
 * placeholder, start with <option value="" disabled> and pass defaultValue="". It needs a
 * name: a Label (htmlFor + id) or aria-label. Link help text or an error with
 * aria-describedby, and set aria-invalid when the value is wrong.
 */
export function Select({ size = "base", className, ...props }: SelectProps) {
  return (
    <span data-slot="select" data-size={size} className={root({ className })}>
      <select className={select({ size })} {...props} />
      <Icon as={ChevronDown} className={chevron({ size })} />
    </span>
  );
}
