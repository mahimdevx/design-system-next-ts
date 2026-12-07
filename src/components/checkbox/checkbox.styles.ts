import { tv } from "@utils/tv";

export const checkboxVariants = tv({
  slots: {
    // The input and its marks share one grid cell, so the marks sit on top of the box
    root: "relative inline-grid size-4 shrink-0 place-items-center *:col-start-1 *:row-start-1",
    input: [
      "peer size-4 cursor-pointer appearance-none rounded-sm border border-input bg-transparent shadow-xs",
      "transition-[background-color,border-color] duration-200 ease-in-out",
      "checked:border-primary checked:bg-primary indeterminate:border-primary indeterminate:bg-primary",
      // An outline outside the box: a darker border wouldn't show on the filled primary box
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
      "aria-invalid:border-destructive-text",
      "disabled:cursor-not-allowed disabled:opacity-50",
      // Forced colors drop the fill: keep the checked box visible with system colors
      "forced-colors:checked:bg-[Highlight] forced-colors:indeterminate:bg-[Highlight]",
      "forced-colors:border-[CanvasText] forced-colors:forced-color-adjust-none"
    ],
    // Shown by the input's state (peer), so the input stays a plain native checkbox
    check: [
      // Not while indeterminate: setting indeterminate does not clear checked
      "hidden text-primary-foreground [--icon-size:0.75rem] peer-[:checked:not(:indeterminate)]:block",
      "peer-disabled:opacity-50 forced-colors:text-[HighlightText]"
    ],
    // indeterminate is set from JavaScript (input.indeterminate = true), e.g. "select all"
    indeterminate: [
      "hidden text-primary-foreground [--icon-size:0.75rem] peer-indeterminate:block",
      "peer-disabled:opacity-50 forced-colors:text-[HighlightText]"
    ]
  }
});
