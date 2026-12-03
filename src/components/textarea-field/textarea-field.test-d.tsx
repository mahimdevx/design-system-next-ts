// Type tests: never run, only compiled by `pnpm typecheck`. Each @ts-expect-error fails
// the typecheck if the line below it stops being a type error.
import { TextareaField } from "./textarea-field";

export const field = (
  <TextareaField label="Message" rows={4} maxLength={500} error="Required" />
);

export const noLabel = (
  // @ts-expect-error -- a visible label is required
  <TextareaField rows={4} />
);
