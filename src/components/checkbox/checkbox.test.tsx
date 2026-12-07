import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test } from "vitest";

import { Label } from "@components/label";

import { Checkbox } from "./checkbox";

describe("Checkbox", () => {
  test("is a native checkbox: its label and Space toggle it", async () => {
    const user = userEvent.setup();
    render(
      <>
        <Checkbox id="terms" name="terms" />
        <Label htmlFor="terms">Accept the terms</Label>
      </>
    );

    const checkbox = screen.getByRole("checkbox", { name: "Accept the terms" });
    expect(checkbox).not.toBeChecked();

    await user.click(screen.getByText("Accept the terms"));
    expect(checkbox).toBeChecked();

    await user.keyboard(" ");
    expect(checkbox).not.toBeChecked();
  });

  test("posts its value with the form when checked", async () => {
    const user = userEvent.setup();
    render(
      <form aria-label="Preferences">
        <Checkbox aria-label="Newsletter" name="newsletter" value="weekly" />
      </form>
    );

    await user.click(screen.getByRole("checkbox", { name: "Newsletter" }));

    const data = new FormData(
      screen.getByRole("form", { name: "Preferences" }) as HTMLFormElement
    );
    expect(data.get("newsletter")).toBe("weekly");
  });

  test("its marks are decorative", () => {
    render(<Checkbox aria-label="Remember me" defaultChecked />);

    expect(screen.getByRole("checkbox", { name: "Remember me" })).toBeChecked();
    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });
});
