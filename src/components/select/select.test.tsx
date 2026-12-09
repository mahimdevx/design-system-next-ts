import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test } from "vitest";

import { Label } from "@components/label";

import { Select } from "./select";

describe("Select", () => {
  test("is a native select named by its label: choosing an option posts its value", async () => {
    const user = userEvent.setup();
    render(
      <form aria-label="Shipping">
        <Label htmlFor="country">Country</Label>
        <Select id="country" name="country" defaultValue="" required>
          <option value="" disabled>
            Choose a country
          </option>
          <option value="ca">Canada</option>
          <option value="uk">United Kingdom</option>
        </Select>
      </form>
    );

    const select = screen.getByRole("combobox", { name: "Country" });
    expect(select).toHaveValue("");
    expect(select).toBeRequired();

    await user.selectOptions(select, "United Kingdom");

    expect(select).toHaveValue("uk");
    const data = new FormData(
      screen.getByRole("form", { name: "Shipping" }) as HTMLFormElement
    );
    expect(data.get("country")).toBe("uk");
  });

  test("groups options with optgroup", () => {
    render(
      <Select aria-label="Time zone">
        <optgroup label="Europe">
          <option>London</option>
          <option>Paris</option>
        </optgroup>
      </Select>
    );

    expect(screen.getByRole("group", { name: "Europe" })).toBeInTheDocument();
    expect(screen.getAllByRole("option")).toHaveLength(2);
  });

  test("size is the look: the native visible-rows attribute is not rendered", () => {
    render(
      <Select aria-label="Plan" size="lg">
        <option>Free</option>
      </Select>
    );

    // With a size above 1 the browser would draw a list box instead of a drop-down
    expect(screen.getByRole("combobox", { name: "Plan" })).not.toHaveAttribute("size");
  });

  test("its chevron is decorative", () => {
    render(
      <Select aria-label="Plan">
        <option>Free</option>
      </Select>
    );

    expect(screen.queryByRole("img")).not.toBeInTheDocument();
  });
});
