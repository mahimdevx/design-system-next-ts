import type { ComponentProps } from "react";

import { radioVariants } from "./radio.styles";

const { root, input, dot } = radioVariants();

// type is always radio; className places the circle (its wrapper)
type RadioProps = Omit<ComponentProps<"input">, "type">;

/*
 * A native radio button with the system's look. Radios with the same name form one group:
 * the browser lets one be checked, Tab enters the group once and the arrow keys move the
 * choice. Put the group in a <fieldset> with a <legend> to name it. A server component.
 */
export function Radio({ className, ...props }: RadioProps) {
  return (
    <span data-slot="radio" className={root({ className })}>
      <input type="radio" className={input()} {...props} />
      <span aria-hidden className={dot()} />
    </span>
  );
}
