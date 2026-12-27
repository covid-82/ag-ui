import { fireEvent, render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import { axe } from "vitest-axe";
import {
  Accordion,
  Alert,
  Avatar,
  BottomNav,
  Breadcrumb,
  Button,
  Checkbox,
  Dialog,
  Drawer,
  DropdownMenu,
  EmptyState,
  Footer,
  FormField,
  Header,
  Hero,
  Input,
  Pagination,
  Radio,
  SearchInput,
  SectionHeader,
  Select,
  Sidebar,
  Skeleton,
  SkipLink,
  StatCard,
  Switch,
  Table,
  Tabs,
  Textarea,
  Toast,
  Tooltip,
} from "../src";

describe("@covid-82/ag-ui components", () => {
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

  it("Layout blocks (Header, Hero, Sidebar, SectionHeader, Footer) pass axe", async () => {
    const { container } = render(
      <div>
        <Header
          brand={<span>AG UI</span>}
          items={[{ label: "Home", active: true }, { label: "Docs" }]}
          actions={<Button size="sm">Sign in</Button>}
        />
        <Hero
          eyebrow="UI Library"
          title="Predictable React components"
          description="Contrast-paired tokens and keyboard behavior."
          actions={<Button variant="accent">Get started</Button>}
        />
        <SectionHeader title="Metrics" description="Snapshot" />
        <Sidebar
          header="Admin"
          groups={[{ label: "Menu", items: [{ label: "Overview", active: true }] }]}
        />
        <Footer
          brand="AG UI"
          columns={[{ heading: "Links", links: [{ label: "Docs", href: "#docs" }] }]}
          copyright="© 2026 AG UI"
        />
      </div>,
    );
    expect(screen.getByRole("heading", { name: "Predictable React components" })).toBeVisible();
    expect(await axe(container)).toHaveNoViolations();
  });

  it("Forms, DataDisplay, and Overlays render cleanly and pass axe", async () => {
    const onSwitch = vi.fn();
    const onSearch = vi.fn();
    const onPage = vi.fn();
    const onSelect = vi.fn();
    const onClose = vi.fn();
    const { container } = render(
      <div>
        <FormField label="Email">
          <Input type="email" defaultValue="hi@example.com" />
        </FormField>
        <FormField label="Bio">
          <Textarea defaultValue="Hello" />
        </FormField>
        <FormField label="Plan">
          <Select defaultValue="free">
            <option value="free">Free</option>
          </Select>
        </FormField>
        <Checkbox label="Accept terms" defaultChecked />
        <Radio name="r" label="Option A" defaultChecked />
        <Switch checked={false} onChange={onSwitch} label="Dark mode" />
        <SearchInput value="btn" onChange={onSearch} />
        <StatCard label="Users" value={120} delta="+12%" />
        <Avatar alt="Adi" fallback="AG" />
        <Skeleton />
        <EmptyState title="Empty" description="No items yet." />
        <Table columns={[{ key: "name", header: "Name" }]} data={[{ id: 1, name: "Button" }]} />
        <Pagination page={1} totalPages={3} onPageChange={onPage} />
        <Breadcrumb items={[{ label: "Home", onClick: () => {} }, { label: "Docs" }]} />
        <Accordion items={[{ id: "1", title: "FAQ", content: "Answer" }]} />
        <BottomNav items={[{ value: "home", label: "Home" }]} activeValue="home" onValueChange={() => {}} />
        <DropdownMenu label="Actions" items={[{ label: "Edit", onSelect }]} />
        <Tooltip content="Tip"><Button size="sm">Hover</Button></Tooltip>
        <Drawer open onClose={onClose} title="Panel">Body</Drawer>
        <Toast message="Saved" onClose={() => {}} />
      </div>,
    );
    fireEvent.click(screen.getByRole("switch", { name: "Dark mode" }));
    expect(onSwitch).toHaveBeenCalledWith(true);
    fireEvent.click(screen.getByRole("button", { name: "Clear search" }));
    expect(onSearch).toHaveBeenCalledWith("");
    fireEvent.click(screen.getByRole("button", { name: "Next" }));
    expect(onPage).toHaveBeenCalledWith(2);
    fireEvent.click(screen.getByRole("button", { name: /Actions/i }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Edit" }));
    expect(onSelect).toHaveBeenCalledTimes(1);
    expect(await axe(container)).toHaveNoViolations();
  });
});
