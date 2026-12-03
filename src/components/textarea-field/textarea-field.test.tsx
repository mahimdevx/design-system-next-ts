import { render, screen } from "@testing-library/react";
import { describe, expect, test } from "vitest";

import { TextareaField } from "./textarea-field";

describe("TextareaField", () => {
  test("the label names the textarea and the description describes it", () => {
    render(<TextareaField label="Message" description="Up to 500 characters." />);

    const textarea = screen.getByRole("textbox", { name: "Message" });
    expect(textarea).toHaveAccessibleDescription("Up to 500 characters.");
    expect(textarea).not.toBeInvalid();
  });

  test("an error marks it invalid and is read after the description", () => {
    render(
      <TextareaField
        label="Message"
        description="Up to 500 characters."
        error="Write a message before sending"
      />
    );

    const textarea = screen.getByRole("textbox", { name: "Message" });
    expect(textarea).toBeInvalid();
    expect(textarea).toHaveAccessibleDescription(
      "Up to 500 characters. Write a message before sending"
    );
  });

  test("keeps a given id and aria-describedby; two fields get different ids", () => {
    render(
      <>
        <p id="tone">Keep it friendly.</p>
        <TextareaField label="Reply" id="reply" aria-describedby="tone" />
        <TextareaField label="Notes" />
      </>
    );

    const reply = screen.getByRole("textbox", { name: "Reply" });
    expect(reply).toHaveAttribute("id", "reply");
    expect(reply).toHaveAccessibleDescription("Keep it friendly.");
    expect(screen.getByRole("textbox", { name: "Notes" }).id).not.toBe("reply");
  });

  test("passes the other props to the textarea", () => {
    render(
      <TextareaField label="Bio" name="bio" defaultValue="Hello" rows={6} disabled />
    );

    const textarea = screen.getByRole("textbox", { name: "Bio" });
    expect(textarea).toHaveValue("Hello");
    expect(textarea).toHaveAttribute("rows", "6");
    expect(textarea).toBeDisabled();
  });
});
