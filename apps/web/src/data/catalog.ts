import type { ComponentDefinition } from "./types";
import { extraComponents } from "./extra-catalog";
import { utilityComponents } from "./utility-catalog";

export {
  categories,
  type ComponentCategory,
  type ComponentDefinition,
  type ComponentId,
  type PropDefinition,
} from "./types";

const coreComponents: ComponentDefinition[] = [
  {
    id: "button",
    name: "Button",
    category: "Actions",
    description:
      "Pemicu aksi dengan hierarki yang jelas, dukungan ikon, dan status interaksi lengkap.",
    status: "Stable",
    version: "1.4.0",
    importName: "Button",
    code: `import { Button } from "@ag-ui/react";
import { ArrowRight } from "lucide-react";

export function Example() {
  return (
    <Button variant="primary" size="md">
      Continue
      <ArrowRight size={16} />
    </Button>
  );
}`,
    props: [
      {
        name: "variant",
        type: '"primary" | "secondary" | "outline" | "ghost" | "danger"',
        defaultValue: '"primary"',
        description: "Mengatur hierarki visual tombol.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        description: "Mengatur tinggi dan ruang dalam tombol.",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "Menonaktifkan interaksi tombol.",
      },
      {
        name: "onClick",
        type: "() => void",
        defaultValue: "—",
        description: "Callback saat tombol diaktifkan.",
      },
    ],
    keywords: ["action", "cta", "submit", "icon"],
  },
  {
    id: "text-field",
    name: "Text field",
    category: "Forms",
    description:
      "Input teks yang aksesibel dengan label, ikon, helper text, dan validasi terintegrasi.",
    status: "Stable",
    version: "1.3.2",
    importName: "TextField",
    code: `import { TextField } from "@ag-ui/react";
import { Mail } from "lucide-react";

export function Example() {
  return (
    <TextField
      label="Email address"
      placeholder="you@example.com"
      icon={<Mail size={16} />}
      helperText="We'll never share your email."
    />
  );
}`,
    props: [
      {
        name: "label",
        type: "string",
        defaultValue: "—",
        description: "Label yang terasosiasi dengan input.",
      },
      {
        name: "placeholder",
        type: "string",
        defaultValue: "—",
        description: "Petunjuk singkat format isian.",
      },
      {
        name: "error",
        type: "string",
        defaultValue: "—",
        description: "Pesan validasi di bawah input.",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "Menonaktifkan isian input.",
      },
    ],
    keywords: ["input", "form", "email", "validation"],
  },
  {
    id: "selection",
    name: "Selection controls",
    category: "Forms",
    description:
      "Checkbox, radio, dan switch untuk membantu pengguna memilih tanpa ambiguitas.",
    status: "Stable",
    version: "1.2.0",
    importName: "Checkbox, Radio, Switch",
    code: `import { Checkbox, Radio, Switch } from "@ag-ui/react";

export function Example() {
  return (
    <div className="space-y-4">
      <Checkbox label="Remember me" defaultChecked />
      <Radio label="Monthly billing" name="billing" />
      <Switch label="Notifications" defaultChecked />
    </div>
  );
}`,
    props: [
      {
        name: "checked",
        type: "boolean",
        defaultValue: "false",
        description: "Status kontrol saat ini.",
      },
      {
        name: "label",
        type: "string",
        defaultValue: "—",
        description: "Teks label yang dapat diklik.",
      },
      {
        name: "onChange",
        type: "(checked: boolean) => void",
        defaultValue: "—",
        description: "Callback saat status berubah.",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "Menonaktifkan kontrol.",
      },
    ],
    keywords: ["checkbox", "radio", "switch", "toggle", "form"],
  },
  {
    id: "card",
    name: "Card",
    category: "Data display",
    description:
      "Kontainer fleksibel untuk mengelompokkan informasi dan aksi yang saling berkaitan.",
    status: "Stable",
    version: "1.5.1",
    importName: "Card",
    code: `import { Card, Button } from "@ag-ui/react";

export function Example() {
  return (
    <Card className="max-w-sm">
      <Card.Header>
        <Card.Title>Starter plan</Card.Title>
        <Card.Description>For personal projects.</Card.Description>
      </Card.Header>
      <Card.Content>
        <strong>$12</strong> / month
      </Card.Content>
      <Card.Footer>
        <Button>Choose plan</Button>
      </Card.Footer>
    </Card>
  );
}`,
    props: [
      {
        name: "variant",
        type: '"elevated" | "outlined" | "filled"',
        defaultValue: '"outlined"',
        description: "Mengatur perlakuan permukaan kartu.",
      },
      {
        name: "interactive",
        type: "boolean",
        defaultValue: "false",
        description: "Menambahkan affordance hover dan fokus.",
      },
      {
        name: "padding",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        description: "Mengatur ruang dalam kartu.",
      },
      {
        name: "asChild",
        type: "boolean",
        defaultValue: "false",
        description: "Meneruskan props ke elemen anak.",
      },
    ],
    keywords: ["container", "pricing", "surface", "profile"],
  },
  {
    id: "badge",
    name: "Badge",
    category: "Data display",
    description:
      "Label ringkas untuk menandai status, kategori, atau metadata penting.",
    status: "Stable",
    version: "1.1.0",
    importName: "Badge",
    code: `import { Badge } from "@ag-ui/react";

export function Example() {
  return (
    <div className="flex gap-2">
      <Badge variant="success" dot>Active</Badge>
      <Badge variant="neutral">Draft</Badge>
      <Badge variant="warning">Pending</Badge>
    </div>
  );
}`,
    props: [
      {
        name: "variant",
        type: '"neutral" | "success" | "warning" | "danger"',
        defaultValue: '"neutral"',
        description: "Mengatur warna semantik badge.",
      },
      {
        name: "dot",
        type: "boolean",
        defaultValue: "false",
        description: "Menampilkan indikator titik.",
      },
      {
        name: "size",
        type: '"sm" | "md"',
        defaultValue: '"md"',
        description: "Mengatur ukuran badge.",
      },
      {
        name: "children",
        type: "ReactNode",
        defaultValue: "—",
        description: "Konten label badge.",
      },
    ],
    keywords: ["status", "label", "tag", "chip"],
  },
  {
    id: "tabs",
    name: "Tabs",
    category: "Navigation",
    description:
      "Navigasi antartampilan setara dengan indikator aktif dan dukungan keyboard.",
    status: "Stable",
    version: "1.2.3",
    importName: "Tabs",
    code: `import { Tabs } from "@ag-ui/react";

export function Example() {
  return (
    <Tabs defaultValue="overview">
      <Tabs.List>
        <Tabs.Trigger value="overview">Overview</Tabs.Trigger>
        <Tabs.Trigger value="activity">Activity</Tabs.Trigger>
      </Tabs.List>
      <Tabs.Content value="overview">Overview content</Tabs.Content>
      <Tabs.Content value="activity">Recent activity</Tabs.Content>
    </Tabs>
  );
}`,
    props: [
      {
        name: "defaultValue",
        type: "string",
        defaultValue: "—",
        description: "Tab yang aktif secara awal.",
      },
      {
        name: "value",
        type: "string",
        defaultValue: "—",
        description: "Nilai tab untuk mode terkontrol.",
      },
      {
        name: "onValueChange",
        type: "(value: string) => void",
        defaultValue: "—",
        description: "Callback ketika tab berubah.",
      },
      {
        name: "orientation",
        type: '"horizontal" | "vertical"',
        defaultValue: '"horizontal"',
        description: "Arah navigasi tabs.",
      },
    ],
    keywords: ["navigation", "segmented", "underline", "panel"],
  },
  {
    id: "mobile-nav",
    name: "Mobile navigation",
    category: "Navigation",
    description:
      "Bottom navigation untuk mobile app dengan active state, badge, dan area sentuh yang nyaman.",
    status: "Beta",
    version: "0.7.0",
    importName: "MobileNav",
    code: `import { MobileNav } from "@ag-ui/react";
import { Home, Search, Heart, User } from "lucide-react";

export function Example() {
  return (
    <MobileNav defaultValue="home">
      <MobileNav.Item value="home" icon={<Home />} label="Home" />
      <MobileNav.Item value="search" icon={<Search />} label="Search" />
      <MobileNav.Item value="saved" icon={<Heart />} label="Saved" badge={3} />
      <MobileNav.Item value="profile" icon={<User />} label="Profile" />
    </MobileNav>
  );
}`,
    props: [
      {
        name: "defaultValue",
        type: "string",
        defaultValue: "—",
        description: "Item navigasi yang aktif secara awal.",
      },
      {
        name: "value",
        type: "string",
        defaultValue: "—",
        description: "Item aktif untuk mode terkontrol.",
      },
      {
        name: "onValueChange",
        type: "(value: string) => void",
        defaultValue: "—",
        description: "Callback ketika destinasi berubah.",
      },
      {
        name: "showLabels",
        type: "boolean",
        defaultValue: "true",
        description: "Menampilkan label di bawah setiap ikon.",
      },
    ],
    keywords: ["mobile", "bottom navigation", "app", "tab bar", "native"],
  },
  {
    id: "alert",
    name: "Alert & Toast",
    category: "Feedback",
    description:
      "Pesan kontekstual dan notifikasi sementara untuk mengomunikasikan status sistem.",
    status: "Beta",
    version: "0.9.0",
    importName: "Alert, useToast",
    code: `import { Alert, useToast } from "@ag-ui/react";

export function Example() {
  const { toast } = useToast();

  return (
    <>
      <Alert variant="success" title="Changes saved">
        Your profile has been updated.
      </Alert>
      <button onClick={() => toast({ title: "Saved!" })}>
        Show toast
      </button>
    </>
  );
}`,
    props: [
      {
        name: "variant",
        type: '"info" | "success" | "warning" | "danger"',
        defaultValue: '"info"',
        description: "Mengatur warna dan ikon semantik.",
      },
      {
        name: "title",
        type: "string",
        defaultValue: "—",
        description: "Judul pesan feedback.",
      },
      {
        name: "dismissible",
        type: "boolean",
        defaultValue: "false",
        description: "Menampilkan tombol tutup.",
      },
      {
        name: "duration",
        type: "number",
        defaultValue: "5000",
        description: "Durasi toast dalam milidetik.",
      },
    ],
    keywords: ["notification", "message", "success", "error", "toast"],
  },
  {
    id: "table",
    name: "Data table",
    category: "Data display",
    description:
      "Tabel responsif untuk memindai, membandingkan, dan menindaklanjuti data.",
    status: "Beta",
    version: "0.8.2",
    importName: "DataTable",
    code: `import { DataTable } from "@ag-ui/react";

const columns = [
  { key: "name", header: "Customer" },
  { key: "status", header: "Status" },
  { key: "amount", header: "Amount", align: "right" },
];

export function Example() {
  return <DataTable columns={columns} data={customers} />;
}`,
    props: [
      {
        name: "columns",
        type: "Column[]",
        defaultValue: "[]",
        description: "Definisi kolom dan render cell.",
      },
      {
        name: "data",
        type: "T[]",
        defaultValue: "[]",
        description: "Koleksi data yang ditampilkan.",
      },
      {
        name: "selectable",
        type: "boolean",
        defaultValue: "false",
        description: "Mengaktifkan seleksi baris.",
      },
      {
        name: "onRowClick",
        type: "(row: T) => void",
        defaultValue: "—",
        description: "Callback ketika baris dipilih.",
      },
    ],
    keywords: ["data", "grid", "rows", "admin", "dashboard"],
  },
  {
    id: "select",
    name: "Select",
    category: "Forms",
    description:
      "Pilihan tunggal dari daftar opsi dengan label, validasi, dan dukungan keyboard.",
    status: "Stable",
    version: "1.0.0",
    importName: "Select",
    code: `import { Select } from "@ag-ui/react";

export function Example() {
  return (
    <Select
      label="Country"
      placeholder="Choose a country"
      options={[
        { value: "id", label: "Indonesia" },
        { value: "sg", label: "Singapore" },
      ]}
      onValueChange={(value) => console.log(value)}
    />
  );
}`,
    props: [
      {
        name: "options",
        type: "SelectOption[]",
        defaultValue: "[]",
        description: "Daftar opsi yang dapat dipilih.",
      },
      {
        name: "value",
        type: "string",
        defaultValue: "—",
        description: "Nilai terpilih untuk mode terkontrol.",
      },
      {
        name: "onValueChange",
        type: "(value: string) => void",
        defaultValue: "—",
        description: "Callback ketika pilihan berubah.",
      },
      {
        name: "error",
        type: "string",
        defaultValue: "—",
        description: "Pesan validasi di bawah select.",
      },
    ],
    keywords: ["select", "dropdown", "option", "form", "combobox"],
  },
  {
    id: "slider",
    name: "Slider",
    category: "Forms",
    description:
      "Kontrol rentang untuk memilih nilai numerik dengan label dan output yang jelas.",
    status: "Stable",
    version: "1.0.0",
    importName: "Slider",
    code: `import { Slider } from "@ag-ui/react";

export function Example() {
  return (
    <Slider
      label="Volume"
      defaultValue={64}
      min={0}
      max={100}
      showValue
    />
  );
}`,
    props: [
      {
        name: "value",
        type: "number[]",
        defaultValue: "—",
        description: "Nilai slider untuk mode terkontrol.",
      },
      {
        name: "min / max",
        type: "number",
        defaultValue: "0 / 100",
        description: "Batas minimum dan maksimum nilai.",
      },
      {
        name: "step",
        type: "number",
        defaultValue: "1",
        description: "Jarak antar nilai yang dapat dipilih.",
      },
      {
        name: "onValueChange",
        type: "(value: number[]) => void",
        defaultValue: "—",
        description: "Callback ketika nilai berubah.",
      },
    ],
    keywords: ["slider", "range", "input", "volume", "filter"],
  },
  {
    id: "avatar",
    name: "Avatar",
    category: "Data display",
    description:
      "Representasi visual pengguna dengan gambar, inisial, fallback, dan status kehadiran.",
    status: "Stable",
    version: "1.1.0",
    importName: "Avatar",
    code: `import { Avatar } from "@ag-ui/react";

export function Example() {
  return (
    <Avatar.Group>
      <Avatar src="/users/anisa.jpg" alt="Anisa" status="online" />
      <Avatar fallback="BR" alt="Bima" />
      <Avatar fallback="+5" />
    </Avatar.Group>
  );
}`,
    props: [
      {
        name: "src",
        type: "string",
        defaultValue: "—",
        description: "URL gambar avatar pengguna.",
      },
      {
        name: "fallback",
        type: "string",
        defaultValue: "—",
        description: "Inisial yang tampil jika gambar tidak tersedia.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg" | "xl"',
        defaultValue: '"md"',
        description: "Mengatur dimensi avatar.",
      },
      {
        name: "status",
        type: '"online" | "offline" | "busy"',
        defaultValue: "—",
        description: "Menampilkan indikator kehadiran.",
      },
    ],
    keywords: ["avatar", "profile", "user", "image", "presence"],
  },
  {
    id: "progress",
    name: "Progress",
    category: "Feedback",
    description:
      "Indikator kemajuan linear dan circular untuk proses yang statusnya dapat diukur.",
    status: "Stable",
    version: "1.0.0",
    importName: "Progress",
    code: `import { Progress } from "@ag-ui/react";

export function Example() {
  return (
    <Progress
      label="Uploading files"
      value={64}
      max={100}
      showValue
    />
  );
}`,
    props: [
      {
        name: "value",
        type: "number",
        defaultValue: "0",
        description: "Nilai kemajuan saat ini.",
      },
      {
        name: "max",
        type: "number",
        defaultValue: "100",
        description: "Nilai maksimum kemajuan.",
      },
      {
        name: "variant",
        type: '"linear" | "circular"',
        defaultValue: '"linear"',
        description: "Mengatur bentuk indikator.",
      },
      {
        name: "indeterminate",
        type: "boolean",
        defaultValue: "false",
        description: "Menampilkan proses tanpa nilai pasti.",
      },
    ],
    keywords: ["progress", "loading", "upload", "percentage", "spinner"],
  },
  {
    id: "skeleton",
    name: "Skeleton",
    category: "Feedback",
    description:
      "Placeholder konten saat data dimuat untuk menjaga kestabilan layout.",
    status: "Stable",
    version: "1.0.0",
    importName: "Skeleton",
    code: `import { Skeleton } from "@ag-ui/react";

export function Example() {
  return (
    <div className="flex items-center gap-3">
      <Skeleton variant="circular" width={40} height={40} />
      <div className="space-y-2">
        <Skeleton width={180} height={12} />
        <Skeleton width={120} height={12} />
      </div>
    </div>
  );
}`,
    props: [
      {
        name: "variant",
        type: '"text" | "circular" | "rectangular"',
        defaultValue: '"text"',
        description: "Mengatur bentuk placeholder.",
      },
      {
        name: "width",
        type: "string | number",
        defaultValue: '"100%"',
        description: "Lebar area skeleton.",
      },
      {
        name: "height",
        type: "string | number",
        defaultValue: "—",
        description: "Tinggi area skeleton.",
      },
      {
        name: "animation",
        type: '"pulse" | "wave" | "none"',
        defaultValue: '"pulse"',
        description: "Mengatur gaya animasi pemuatan.",
      },
    ],
    keywords: ["skeleton", "loading", "placeholder", "shimmer", "content"],
  },
  {
    id: "dialog",
    name: "Dialog",
    category: "Overlays",
    description:
      "Modal yang memfokuskan pengguna pada satu tugas, keputusan, atau informasi penting.",
    status: "Stable",
    version: "1.2.0",
    importName: "Dialog",
    code: `import { Dialog, Button } from "@ag-ui/react";

export function Example() {
  return (
    <Dialog>
      <Dialog.Trigger asChild>
        <Button>Delete project</Button>
      </Dialog.Trigger>
      <Dialog.Content>
        <Dialog.Title>Delete this project?</Dialog.Title>
        <Dialog.Description>
          This action cannot be undone.
        </Dialog.Description>
        <Dialog.Footer>
          <Dialog.Close>Cancel</Dialog.Close>
          <Button variant="danger">Delete</Button>
        </Dialog.Footer>
      </Dialog.Content>
    </Dialog>
  );
}`,
    props: [
      {
        name: "open",
        type: "boolean",
        defaultValue: "—",
        description: "Status dialog untuk mode terkontrol.",
      },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        defaultValue: "—",
        description: "Callback ketika dialog dibuka atau ditutup.",
      },
      {
        name: "size",
        type: '"sm" | "md" | "lg"',
        defaultValue: '"md"',
        description: "Mengatur lebar konten dialog.",
      },
      {
        name: "closeOnOverlayClick",
        type: "boolean",
        defaultValue: "true",
        description: "Menutup dialog saat backdrop dipilih.",
      },
    ],
    keywords: ["dialog", "modal", "popup", "confirmation", "overlay"],
  },
  {
    id: "dropdown",
    name: "Dropdown menu",
    category: "Navigation",
    description:
      "Menu kontekstual untuk menampilkan sekumpulan aksi tanpa memenuhi layar utama.",
    status: "Stable",
    version: "1.1.0",
    importName: "DropdownMenu",
    code: `import { DropdownMenu } from "@ag-ui/react";

export function Example() {
  return (
    <DropdownMenu>
      <DropdownMenu.Trigger>Options</DropdownMenu.Trigger>
      <DropdownMenu.Content>
        <DropdownMenu.Item>Edit profile</DropdownMenu.Item>
        <DropdownMenu.Item>Duplicate</DropdownMenu.Item>
        <DropdownMenu.Separator />
        <DropdownMenu.Item destructive>Delete</DropdownMenu.Item>
      </DropdownMenu.Content>
    </DropdownMenu>
  );
}`,
    props: [
      {
        name: "open",
        type: "boolean",
        defaultValue: "—",
        description: "Status menu untuk mode terkontrol.",
      },
      {
        name: "align",
        type: '"start" | "center" | "end"',
        defaultValue: '"start"',
        description: "Perataan menu terhadap trigger.",
      },
      {
        name: "side",
        type: '"top" | "right" | "bottom" | "left"',
        defaultValue: '"bottom"',
        description: "Posisi menu terhadap trigger.",
      },
      {
        name: "onOpenChange",
        type: "(open: boolean) => void",
        defaultValue: "—",
        description: "Callback ketika menu berubah status.",
      },
    ],
    keywords: ["dropdown", "menu", "actions", "context menu", "popover"],
  },
  {
    id: "accordion",
    name: "Accordion",
    category: "Navigation",
    description:
      "Konten bertingkat yang dapat dibuka dan ditutup untuk mengurangi kepadatan informasi.",
    status: "Stable",
    version: "1.0.0",
    importName: "Accordion",
    code: `import { Accordion } from "@ag-ui/react";

export function Example() {
  return (
    <Accordion type="single" collapsible defaultValue="item-1">
      <Accordion.Item value="item-1">
        <Accordion.Trigger>Is it accessible?</Accordion.Trigger>
        <Accordion.Content>
          Yes. It follows the WAI-ARIA pattern.
        </Accordion.Content>
      </Accordion.Item>
    </Accordion>
  );
}`,
    props: [
      {
        name: "type",
        type: '"single" | "multiple"',
        defaultValue: '"single"',
        description: "Menentukan jumlah panel yang dapat terbuka.",
      },
      {
        name: "collapsible",
        type: "boolean",
        defaultValue: "false",
        description: "Mengizinkan semua panel ditutup.",
      },
      {
        name: "defaultValue",
        type: "string | string[]",
        defaultValue: "—",
        description: "Panel yang terbuka secara awal.",
      },
      {
        name: "onValueChange",
        type: "(value: string) => void",
        defaultValue: "—",
        description: "Callback ketika panel berubah.",
      },
    ],
    keywords: ["accordion", "collapse", "faq", "disclosure", "expand"],
  },
  {
    id: "pagination",
    name: "Pagination",
    category: "Navigation",
    description:
      "Navigasi halaman untuk dataset besar dengan previous, next, dan nomor halaman.",
    status: "Stable",
    version: "1.0.0",
    importName: "Pagination",
    code: `import { Pagination } from "@ag-ui/react";

export function Example() {
  return (
    <Pagination
      page={2}
      totalPages={10}
      onPageChange={(page) => console.log(page)}
    />
  );
}`,
    props: [
      {
        name: "page",
        type: "number",
        defaultValue: "1",
        description: "Halaman aktif saat ini.",
      },
      {
        name: "totalPages",
        type: "number",
        defaultValue: "1",
        description: "Jumlah seluruh halaman.",
      },
      {
        name: "siblingCount",
        type: "number",
        defaultValue: "1",
        description: "Jumlah halaman di sekitar halaman aktif.",
      },
      {
        name: "onPageChange",
        type: "(page: number) => void",
        defaultValue: "—",
        description: "Callback ketika halaman berubah.",
      },
    ],
    keywords: ["pagination", "pages", "next", "previous", "navigation"],
  },
  {
    id: "tooltip",
    name: "Tooltip",
    category: "Overlays",
    description:
      "Informasi singkat saat hover atau fokus tanpa mengganggu alur interaksi utama.",
    status: "Stable",
    version: "1.0.0",
    importName: "Tooltip",
    code: `import { Tooltip, Button } from "@ag-ui/react";

export function Example() {
  return (
    <Tooltip content="Add to your library" side="top">
      <Button variant="outline">Hover me</Button>
    </Tooltip>
  );
}`,
    props: [
      {
        name: "content",
        type: "ReactNode",
        defaultValue: "—",
        description: "Konten informasi di dalam tooltip.",
      },
      {
        name: "side",
        type: '"top" | "right" | "bottom" | "left"',
        defaultValue: '"top"',
        description: "Posisi tooltip terhadap trigger.",
      },
      {
        name: "delayDuration",
        type: "number",
        defaultValue: "300",
        description: "Jeda sebelum tooltip muncul dalam ms.",
      },
      {
        name: "disabled",
        type: "boolean",
        defaultValue: "false",
        description: "Menonaktifkan tampilan tooltip.",
      },
    ],
    keywords: ["tooltip", "hint", "hover", "popover", "help"],
  },
];

export const components: ComponentDefinition[] = [
  ...coreComponents,
  ...extraComponents,
  ...utilityComponents,
];

export const getComponent = (id: string) =>
  components.find((component) => component.id === id) ?? components[0];
