import { tv } from "@utils/tv";

// The same layout as TextField (duplicated on purpose: no coupling between components)
export const textareaFieldVariants = tv({
  slots: {
    root: "group/textarea-field flex flex-col gap-2",
    // The label sits before the textarea, so it reads the disabled state from the root
    label: "group-has-disabled/textarea-field:opacity-50",
    description: "text-sm leading-5 text-muted-foreground",
    // The -text color: plain destructive is a fill and fails as text in dark mode
    error: "text-sm leading-5 font-medium text-destructive-text"
  }
});
