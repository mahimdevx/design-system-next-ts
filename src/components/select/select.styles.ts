import { tv } from "@utils/tv";

// The field looks like Input (duplicated on purpose: no coupling between components)
export const selectVariants = tv({
  slots: {
    // The select and its chevron share one grid cell, so the chevron sits on top of it
    root: "relative grid w-full min-w-0 *:col-start-1 *:row-start-1",
    select: [
      "peer w-full min-w-0 cursor-pointer appearance-none rounded-md border border-input bg-transparent text-foreground shadow-xs",
      "transition-[color,border-color,box-shadow] duration-200 ease-in-out",
      // A disabled option chosen by default is the placeholder ("Choose a country"):
      // muted like Input's placeholder text
      "has-[option:disabled:checked]:text-muted-foreground",
      // The open list is the browser's own (it follows color-scheme); some browsers color
      // its options like the select, so they get the popover pair, not the muted text
      "*:bg-popover *:text-popover-foreground",
      // Focus: no ring around the field. The border turns dark and doubles to 2px, drawn
      // inside (inset-ring), so nothing shifts. Forced colors get outline-hidden's outline
      "focus-visible:border-ring focus-visible:inset-ring-1 focus-visible:inset-ring-ring focus-visible:outline-hidden",
      // Invalid: the -text color, so the border keeps 3:1 in dark mode (destructive is a fill)
      "aria-invalid:border-destructive-text aria-invalid:focus-visible:inset-ring-destructive-text",
      "disabled:cursor-not-allowed disabled:opacity-50"
    ],
    // Decorative: the select itself is the control, and a click on the chevron reaches it
    chevron: [
      "pointer-events-none self-center justify-self-end text-muted-foreground",
      "peer-disabled:opacity-50"
    ]
  },
  variants: {
    // Input's sizes: the same heights, start padding and text size, so the text lines up
    // in a column of fields. The end padding keeps the text clear of the chevron
    // (its inset + its size + 8px). 16px text on phones: iOS Safari zooms otherwise
    size: {
      sm: { select: "h-10 ps-3 pe-9 text-base sm:text-sm", chevron: "me-3" },
      base: { select: "h-12 ps-4 pe-10 text-base sm:text-sm", chevron: "me-4" },
      lg: { select: "h-14 ps-4 pe-10 text-base", chevron: "me-4" },
      xl: {
        select: "h-16 ps-5 pe-12 text-lg",
        chevron: "me-5 [--icon-size:1.25rem]"
      }
    }
  },
  defaultVariants: {
    size: "base"
  }
});
