import type { ComponentProps } from "react";

import { switchVariants } from "./switch.styles";

const { root, input, thumb } = switchVariants();

// type is always checkbox; className places the switch (its wrapper)
type SwitchProps = Omit<ComponentProps<"input">, "type" | "role">;

/*
 * An on/off switch: a native checkbox with role="switch", so screen readers say "on" and
 * "off", Space toggles it and it posts with its form ("on" when checked). Use it for a
 * setting that applies at once; use Checkbox for choices that are submitted together.
 * A server component.
 */
export function Switch({ className, ...props }: SwitchProps) {
  return (
    <span data-slot="switch" className={root({ className })}>
      <input type="checkbox" role="switch" className={input()} {...props} />
      <span aria-hidden className={thumb()} />
    </span>
  );
}
