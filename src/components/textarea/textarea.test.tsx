import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, test } from "vitest";

import { Textarea } from "./textarea";

describe("Textarea", () => {
  test("is a multi-line text box that takes typing and native attributes", async () => {
    const user = userEvent.setup();
    render(<Textarea aria-label="Message" name="message" maxLength={20} required />);

    const textarea = screen.getByRole("textbox", { name: "Message" });
    await user.type(textarea, "First line{Enter}Second");

    expect(textarea).toHaveValue("First line\nSecond");
    expect(textarea).toBeRequired();
    expect(textarea).toHaveAttribute("maxlength", "20");
  });
});
