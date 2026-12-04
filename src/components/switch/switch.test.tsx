import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test } from "vitest";

import { Switch } from "./switch";

describe("Switch", () => {
  test("is a switch that a click and Space turn on and off", async () => {
    const user = userEvent.setup();
    render(<Switch aria-label="Airplane mode" />);

    const toggle = screen.getByRole("switch", { name: "Airplane mode" });
    expect(toggle).not.toBeChecked();

    await user.click(toggle);
    expect(toggle).toBeChecked();

    await user.keyboard(" ");
    expect(toggle).not.toBeChecked();
  });

  test("disabled switches don't change", async () => {
    const user = userEvent.setup();
    render(<Switch aria-label="Sync" defaultChecked disabled />);

    await user.click(screen.getByRole("switch", { name: "Sync" }));

    expect(screen.getByRole("switch", { name: "Sync" })).toBeChecked();
  });
});
