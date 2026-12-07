import { tv } from "@utils/tv";

export const switchVariants = tv({
  slots: {
    root: "relative inline-flex h-5 w-9 shrink-0 items-center",
    // The track: border-input (3:1) when off, primary when on. The transparent border
    // becomes visible in forced colors, so the track keeps its outline there
    input: [
      "peer h-5 w-9 cursor-pointer appearance-none rounded-full border border-transparent bg-input",
      "transition-[background-color] duration-200 ease-in-out checked:bg-primary",
      // An outline outside the track, like Checkbox and Radio
      "focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring",
      "aria-invalid:border-destructive-text",
      "disabled:cursor-not-allowed disabled:opacity-50",
      "forced-colors:border-[CanvasText] forced-colors:forced-color-adjust-none forced-colors:checked:bg-[Highlight]"
    ],
    // The thumb slides to the end when on (and to the start in right-to-left text)
    thumb: [
      "pointer-events-none absolute start-0.5 size-4 rounded-full bg-background shadow-xs",
      "transition-transform duration-200 ease-in-out",
      "peer-checked:translate-x-4 peer-disabled:opacity-50 rtl:peer-checked:-translate-x-4",
      "forced-colors:bg-[CanvasText] forced-colors:forced-color-adjust-none"
    ]
  }
});
