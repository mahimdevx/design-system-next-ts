import { tv } from "@utils/tv";

// The same look as Input (duplicated on purpose: no coupling between components)
export const textareaVariants = tv({
  base: [
    "w-full min-w-0 rounded-md border border-input bg-transparent text-foreground shadow-xs",
    "transition-[color,border-color,box-shadow] duration-200 ease-in-out",
    "selection:bg-primary selection:text-primary-foreground placeholder:text-muted-foreground",
    // Grows with its text (no JS); about 3 lines when empty, scrolls once it's tall.
    // Browsers without field-sizing use the rows attribute instead
    "field-sizing-content max-h-80 min-h-24 resize-y",
    // Focus: no ring around the field. The border turns dark and doubles to 2px, drawn
    // inside (inset-ring), so nothing shifts. Forced colors get outline-hidden's outline
    "focus-visible:border-ring focus-visible:inset-ring-1 focus-visible:inset-ring-ring focus-visible:outline-hidden",
    // Invalid: the -text color, so the border keeps 3:1 in dark mode (destructive is a fill)
    "aria-invalid:border-destructive-text aria-invalid:focus-visible:inset-ring-destructive-text",
    "disabled:cursor-not-allowed disabled:opacity-50"
  ],
  variants: {
    // Input's sizes: the same side padding and text size, so text lines up in a column of
    // fields. Top padding puts the first line where Input's text sits:
    // (Input height - 2px border - line height) / 2. sm and base use 16px text on phones
    // (iOS zoom), so their top padding changes at sm too
    size: {
      sm: "px-3 py-1.75 text-base sm:py-2.25 sm:text-sm",
      base: "px-4 py-2.75 text-base sm:py-3.25 sm:text-sm",
      lg: "px-4 py-3.75 text-base",
      xl: "px-5 py-4.25 text-lg"
    }
  },
  defaultVariants: {
    size: "base"
  }
});
