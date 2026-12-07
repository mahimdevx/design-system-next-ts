import { tv } from "@utils/tv";

export const radioVariants = tv({
  slots: {
    // The input and its dot share one grid cell, so the dot sits in the middle of the circle
    root: "relative inline-grid size-4 shrink-0 place-items-center *:col-start-1 *:row-start-1",
    input: [
      "peer size-4 cursor-pointer appearance-none rounded-full border border-input bg-transparent shadow-xs",
      "transition-[border-color] duration-200 ease-in-out checked:border-primary",
      // An outline outside the circle, like Checkbox
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
      "aria-invalid:border-destructive-text",
      "disabled:cursor-not-allowed disabled:opacity-50",
      "forced-colors:border-[CanvasText] forced-colors:forced-color-adjust-none"
    ],
    // Shown by the input's state (peer), so the input stays a plain native radio
    dot: [
      "pointer-events-none hidden size-2 rounded-full bg-primary peer-checked:block",
      "peer-disabled:opacity-50 forced-colors:bg-[Highlight] forced-colors:forced-color-adjust-none"
    ]
  }
});
