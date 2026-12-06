import type { ComponentProps } from "react";

import { Label as LabelPrimitive } from "radix-ui";

import { labelVariants } from "./label.styles";

type LabelProps = ComponentProps<typeof LabelPrimitive.Root>;

/*
 * Names a form control: point htmlFor at the control's id, or wrap the control. Radix's
 * label keeps a double-click from selecting the label text.
 */
export function Label({ className, ...props }: LabelProps) {
  const labelClasses = labelVariants({ className });

  return <LabelPrimitive.Root data-slot="label" className={labelClasses} {...props} />;
}
