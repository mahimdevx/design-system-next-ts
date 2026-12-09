// Type tests: never run, only compiled by `pnpm typecheck`. Each @ts-expect-error fails
// the typecheck if the line below it stops being a type error.
import { Select } from "./select";

export const sized = (
  <Select aria-label="Plan" size="sm" defaultValue="free">
    <option value="free">Free</option>
  </Select>
);

export const multiple = (
  // @ts-expect-error -- several choices are a group of Checkboxes
  <Select aria-label="Toppings" multiple>
    <option>Cheese</option>
  </Select>
);

export const rows = (
  // @ts-expect-error -- size is the look (sm-xl), not the number of visible rows
  <Select aria-label="Plan" size={4}>
    <option>Free</option>
  </Select>
);
