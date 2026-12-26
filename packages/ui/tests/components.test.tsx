import "@testing-library/jest-dom/vitest";
import "vitest-axe/extend-expect";
import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import { Alert, Button, Dialog, SkipLink, Tabs } from "../src";

describe("@adgzmn/ag-ui components", () => {
  it("Button defaults to type=button and passes axe", async () => {
    const { container } = render(<Button>Save</Button>);
    expect(screen.getByRole("button", { name: "Save" })).toHaveAttribute("type", "button");
    expect(await axe(container)).toHaveNoViolations();
  });

  it("Alert renders accessible alert role", async () => {
    const { container } = render(<Alert title="Saved">Changes applied.</Alert>);
    expect(screen.getByRole("alert")).toHaveTextContent("Saved");
    expect(await axe(container)).toHaveNoViolations();
  });

  it("Dialog closes on Escape and keeps backdrop aria-hidden as sibling", async () => {
    const onClose = vi.fn();
    const { container } = render(
      <Dialog open onClose={onClose} title="Delete item">
        <Button variant="danger">Confirm</Button>
      </Dialog>,
    );
    const dialog = screen.getByRole("dialog", { name: "Delete item" });
    expect(dialog).toBeVisible();
    expect(dialog.closest('[aria-hidden="true"]')).toBeNull();
    fireEvent.keyDown(document, { key: "Escape" });
    expect(onClose).toHaveBeenCalledTimes(1);
    expect(await axe(container)).toHaveNoViolations();
  });

  it("Tabs supports ArrowRight keyboard navigation", async () => {
    const onChange = vi.fn();
    const { container } = render(
      <Tabs
        value="a"
        onValueChange={onChange}
        items={[
          { value: "a", label: "Overview", content: <p>Panel A</p> },
          { value: "b", label: "API", content: <p>Panel B</p> },
        ]}
      />,
    );
    const first = screen.getByRole("tab", { name: "Overview" });
    first.focus();
    fireEvent.keyDown(first, { key: "ArrowRight" });
    expect(onChange).toHaveBeenCalledWith("b");
    expect(await axe(container)).toHaveNoViolations();
  });

  it("SkipLink focuses main-content without mutating location.hash", () => {
    render(
      <>
        <SkipLink targetId="main-content" />
        <main id="main-content">Content</main>
      </>,
    );
    const before = window.location.hash;
    fireEvent.click(screen.getByRole("link", { name: "Skip to main content" }));
    expect(window.location.hash).toBe(before);
    expect(document.getElementById("main-content")).toHaveFocus();
  });
});
