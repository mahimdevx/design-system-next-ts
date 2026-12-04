// Type tests: never run, only compiled by `pnpm typecheck`. Each @ts-expect-error fails
// the typecheck if the line below it stops being a type error.
import { Radio } from "@components/radio";
import { Switch } from "@components/switch";

import { Checkbox } from "./checkbox";

export const controls = (
  <>
    <Checkbox aria-label="Terms" name="terms" defaultChecked />
    <Radio aria-label="Express" name="delivery" value="express" />
    <Switch aria-label="Sync" name="sync" />
  </>
);

export const checkboxType = (
  // @ts-expect-error -- always a checkbox
  <Checkbox aria-label="Terms" type="radio" />
);

export const radioType = (
  // @ts-expect-error -- always a radio
  <Radio aria-label="Express" type="checkbox" />
);

export const switchRole = (
  // @ts-expect-error -- always role="switch"
  <Switch aria-label="Sync" role="checkbox" />
);
