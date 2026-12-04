import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test } from "vitest";

import { Radio } from "./radio";

function renderGroup() {
  return render(
    <fieldset>
      <legend>Delivery</legend>
      <Radio aria-label="Standard" name="delivery" value="standard" defaultChecked />
      <Radio aria-label="Express" name="delivery" value="express" />
    </fieldset>
  );
}

describe("Radio", () => {
  test("radios with one name are a group named by the legend", () => {
    renderGroup();

    const group = screen.getByRole("group", { name: "Delivery" });
    expect(group).toContainElement(screen.getByRole("radio", { name: "Standard" }));
    expect(screen.getByRole("radio", { name: "Standard" })).toBeChecked();
  });

  test("checking one unchecks the other", async () => {
    const user = userEvent.setup();
    renderGroup();

    await user.click(screen.getByRole("radio", { name: "Express" }));

    expect(screen.getByRole("radio", { name: "Express" })).toBeChecked();
    expect(screen.getByRole("radio", { name: "Standard" })).not.toBeChecked();
  });
});
