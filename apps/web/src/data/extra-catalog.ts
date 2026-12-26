import type { ComponentDefinition, PropDefinition } from "./types";

type PropTuple = [
  name: string,
  type: string,
  defaultValue: string,
  description: string,
];

type ExtraDefinition = Omit<
  ComponentDefinition,
  "status" | "version" | "props"
> & {
  status?: ComponentDefinition["status"];
  version?: string;
  props: PropTuple[];
};

const snippet = (imports: string, body: string) =>
  `import { ${imports} } from "@ag-ui/react";\n\nexport function Example() {\n  return (\n${body}\n  );\n}`;

const props = (items: PropTuple[]): PropDefinition[] =>
  items.map(([name, type, defaultValue, description]) => ({
    name,
    type,
    defaultValue,
    description,
  }));

const define = (definition: ExtraDefinition): ComponentDefinition => ({
  status: "Stable",
  version: "1.0.0",
  ...definition,
  props: props(definition.props),
});

export const extraComponents: ComponentDefinition[] = [
  define({
    id: "icon-button",
    name: "Icon button",
    category: "Actions",
    description:
      "Tombol ringkas berbasis ikon dengan accessible label untuk aksi yang sudah familiar.",
    importName: "IconButton",
    code: snippet(
      "IconButton",
      `    <IconButton icon="plus" label="Add item" variant="outline" />`,
    ),
    props: [
      ["icon", "ReactNode", "—", "Ikon yang merepresentasikan aksi."],
      ["label", "string", "—", "Nama aksesibel untuk screen reader."],
      [
        "variant",
        '"primary" | "outline" | "ghost"',
        '"ghost"',
        "Gaya visual tombol.",
      ],
      ["size", '"sm" | "md" | "lg"', '"md"', "Ukuran area sentuh tombol."],
    ],
    keywords: ["icon", "button", "action", "toolbar", "compact"],
  }),
  define({
    id: "link",
    name: "Link",
    category: "Actions",
    description:
      "Navigasi teks yang konsisten untuk tautan internal, eksternal, dan inline content.",
    importName: "Link",
    code: snippet(
      "Link",
      `    <Link href="/docs" variant="inline">Read the documentation</Link>`,
    ),
    props: [
      ["href", "string", "—", "Tujuan navigasi tautan."],
      [
        "variant",
        '"inline" | "standalone" | "subtle"',
        '"inline"',
        "Gaya dan penekanan tautan.",
      ],
      [
        "external",
        "boolean",
        "false",
        "Membuka tautan di tab baru dengan aman.",
      ],
      ["asChild", "boolean", "false", "Meneruskan perilaku ke router link."],
    ],
    keywords: ["link", "anchor", "navigation", "external", "inline"],
  }),
  define({
    id: "toggle-group",
    name: "Toggle group",
    category: "Actions",
    description:
      "Kelompok toggle untuk memilih satu atau beberapa opsi yang saling berkaitan.",
    importName: "ToggleGroup",
    code: snippet(
      "ToggleGroup",
      `    <ToggleGroup type="multiple" defaultValue={["bold"]}>
      <ToggleGroup.Item value="bold">Bold</ToggleGroup.Item>
      <ToggleGroup.Item value="italic">Italic</ToggleGroup.Item>
    </ToggleGroup>`,
    ),
    props: [
      ["type", '"single" | "multiple"', '"single"', "Mode pemilihan toggle."],
      ["value", "string[]", "[]", "Item aktif untuk mode terkontrol."],
      [
        "onValueChange",
        "(value: string[]) => void",
        "—",
        "Callback saat pilihan berubah.",
      ],
      ["disabled", "boolean", "false", "Menonaktifkan seluruh grup."],
    ],
    keywords: ["toggle", "toolbar", "formatting", "selection", "group"],
  }),
  define({
    id: "textarea",
    name: "Textarea",
    category: "Forms",
    description:
      "Input multi-baris untuk pesan, deskripsi, dan konten panjang dengan counter opsional.",
    importName: "Textarea",
    code: snippet(
      "Textarea",
      `    <Textarea
      label="Bio"
      placeholder="Tell us about yourself"
      maxLength={200}
      showCount
    />`,
    ),
    props: [
      ["label", "string", "—", "Label yang terasosiasi dengan textarea."],
      ["maxLength", "number", "—", "Batas maksimum karakter."],
      ["showCount", "boolean", "false", "Menampilkan penghitung karakter."],
      ["autoResize", "boolean", "false", "Menyesuaikan tinggi dengan konten."],
    ],
    keywords: ["textarea", "multiline", "message", "description", "form"],
  }),
  define({
    id: "combobox",
    name: "Combobox",
    category: "Forms",
    description:
      "Input pencarian dengan daftar opsi untuk memilih data dari kumpulan besar.",
    importName: "Combobox",
    code: snippet(
      "Combobox",
      `    <Combobox
      label="Assignee"
      options={users}
      placeholder="Search people..."
    />`,
    ),
    props: [
      ["options", "ComboboxOption[]", "[]", "Daftar opsi yang dapat dicari."],
      ["value", "string", "—", "Nilai terpilih saat ini."],
      [
        "onValueChange",
        "(value: string) => void",
        "—",
        "Callback saat opsi dipilih.",
      ],
      [
        "emptyMessage",
        "string",
        '"No results"',
        "Pesan ketika pencarian kosong.",
      ],
    ],
    keywords: ["combobox", "autocomplete", "search", "select", "filter"],
  }),
  define({
    id: "multi-select",
    name: "Multi-select",
    category: "Forms",
    description:
      "Pemilihan beberapa nilai sekaligus dengan chip, pencarian, dan clear action.",
    importName: "MultiSelect",
    code: snippet(
      "MultiSelect",
      `    <MultiSelect
      label="Skills"
      options={skills}
      defaultValue={["react", "design"]}
    />`,
    ),
    props: [
      ["options", "MultiSelectOption[]", "[]", "Daftar opsi yang tersedia."],
      ["value", "string[]", "[]", "Nilai terpilih untuk mode terkontrol."],
      ["max", "number", "—", "Batas maksimum pilihan."],
      [
        "onValueChange",
        "(value: string[]) => void",
        "—",
        "Callback saat pilihan berubah.",
      ],
    ],
    keywords: ["multi select", "tags", "chips", "filter", "form"],
  }),
  define({
    id: "number-input",
    name: "Number input",
    category: "Forms",
    description:
      "Input numerik dengan stepper, batas nilai, format, dan keyboard interaction.",
    importName: "NumberInput",
    code: snippet(
      "NumberInput",
      `    <NumberInput label="Quantity" defaultValue={2} min={1} max={10} />`,
    ),
    props: [
      ["value", "number", "—", "Nilai numerik saat ini."],
      ["min / max", "number", "—", "Batas minimum dan maksimum."],
      ["step", "number", "1", "Jarak perubahan setiap stepper."],
      [
        "onValueChange",
        "(value: number) => void",
        "—",
        "Callback saat nilai berubah.",
      ],
    ],
    keywords: ["number", "quantity", "stepper", "counter", "input"],
  }),
  define({
    id: "otp-input",
    name: "OTP input",
    category: "Forms",
    description:
      "Input kode verifikasi per karakter dengan auto-advance dan paste support.",
    importName: "OtpInput",
    code: snippet(
      "OtpInput",
      `    <OtpInput length={6} onComplete={(code) => verify(code)} />`,
    ),
    props: [
      ["length", "number", "6", "Jumlah digit kode verifikasi."],
      ["value", "string", '""', "Nilai kode saat ini."],
      [
        "onComplete",
        "(value: string) => void",
        "—",
        "Callback saat semua digit terisi.",
      ],
      ["mask", "boolean", "false", "Menyembunyikan karakter kode."],
    ],
    keywords: ["otp", "pin", "verification", "code", "authentication"],
  }),
  define({
    id: "file-upload",
    name: "File upload",
    category: "Forms",
    description:
      "Pemilihan berkas melalui klik atau drag-and-drop dengan validasi dan daftar file.",
    importName: "FileUpload",
    code: snippet(
      "FileUpload",
      `    <FileUpload
      label="Attachment"
      accept="image/*,.pdf"
      maxSize={5 * 1024 * 1024}
      multiple
    />`,
    ),
    props: [
      ["accept", "string", "—", "Tipe file yang diperbolehkan."],
      ["multiple", "boolean", "false", "Mengizinkan banyak file."],
      ["maxSize", "number", "—", "Ukuran maksimum per file dalam bytes."],
      [
        "onFilesChange",
        "(files: File[]) => void",
        "—",
        "Callback saat daftar file berubah.",
      ],
    ],
    keywords: ["upload", "file", "dropzone", "attachment", "drag drop"],
  }),
  define({
    id: "date-picker",
    name: "Date picker",
    category: "Forms",
    description:
      "Pemilihan tanggal melalui input dan kalender dengan format yang dapat disesuaikan.",
    status: "Beta",
    importName: "DatePicker",
    code: snippet(
      "DatePicker",
      `    <DatePicker
      label="Start date"
      value={date}
      onValueChange={setDate}
    />`,
    ),
    props: [
      ["value", "Date", "—", "Tanggal yang dipilih."],
      [
        "onValueChange",
        "(date: Date) => void",
        "—",
        "Callback saat tanggal berubah.",
      ],
      ["min / max", "Date", "—", "Batas tanggal yang dapat dipilih."],
      ["format", "string", '"DD MMM YYYY"', "Format tampilan tanggal."],
    ],
    keywords: ["date", "calendar", "picker", "schedule", "form"],
  }),
  define({
    id: "time-picker",
    name: "Time picker",
    category: "Forms",
    description:
      "Pemilihan waktu dengan interval yang konsisten dan dukungan format 12/24 jam.",
    importName: "TimePicker",
    code: snippet(
      "TimePicker",
      `    <TimePicker label="Meeting time" defaultValue="09:30" step={15} />`,
    ),
    props: [
      ["value", "string", "—", "Waktu dalam format HH:mm."],
      ["step", "number", "15", "Interval menit pada daftar pilihan."],
      ["hourCycle", "12 | 24", "24", "Format tampilan waktu."],
      [
        "onValueChange",
        "(value: string) => void",
        "—",
        "Callback saat waktu berubah.",
      ],
    ],
    keywords: ["time", "clock", "schedule", "picker", "appointment"],
  }),
  define({
    id: "form",
    name: "Form",
    category: "Forms",
    description:
      "Struktur form dan validasi yang menghubungkan label, kontrol, helper, dan error message.",
    importName: "Form, FormField",
    code: snippet(
      "Form, FormField",
      `    <Form onSubmit={handleSubmit}>
      <FormField name="email" label="Email" required>
        <Input type="email" />
      </FormField>
    </Form>`,
    ),
    props: [
      [
        "onSubmit",
        "(values: T) => void",
        "—",
        "Callback saat form valid dikirim.",
      ],
      ["schema", "Schema", "—", "Skema validasi opsional."],
      ["defaultValues", "T", "—", "Nilai awal seluruh field."],
      [
        "layout",
        '"vertical" | "horizontal"',
        '"vertical"',
        "Arah label dan kontrol.",
      ],
    ],
    keywords: ["form", "validation", "field", "submit", "schema"],
  }),
  define({
    id: "breadcrumb",
    name: "Breadcrumb",
    category: "Navigation",
    description:
      "Jejak lokasi halaman untuk membantu pengguna memahami dan menavigasi hierarki.",
    importName: "Breadcrumb",
    code: snippet(
      "Breadcrumb",
      `    <Breadcrumb>
      <Breadcrumb.Item href="/">Home</Breadcrumb.Item>
      <Breadcrumb.Item href="/projects">Projects</Breadcrumb.Item>
      <Breadcrumb.Item current>Website</Breadcrumb.Item>
    </Breadcrumb>`,
    ),
    props: [
      ["separator", "ReactNode", "Chevron", "Pemisah antar level navigasi."],
      ["maxItems", "number", "—", "Batas item sebelum dipadatkan."],
      ["itemsBeforeCollapse", "number", "1", "Item awal yang tetap terlihat."],
      ["itemsAfterCollapse", "number", "1", "Item akhir yang tetap terlihat."],
    ],
    keywords: ["breadcrumb", "hierarchy", "navigation", "path", "trail"],
  }),
  define({
    id: "sidebar",
    name: "Sidebar",
    category: "Navigation",
    description:
      "Navigasi vertikal untuk aplikasi dengan grup menu, active state, dan mode collapsible.",
    importName: "Sidebar",
    code: snippet(
      "Sidebar",
      `    <Sidebar collapsible="icon">
      <Sidebar.Header>AG UI</Sidebar.Header>
      <Sidebar.Item icon={<Home />} active>Dashboard</Sidebar.Item>
      <Sidebar.Item icon={<Settings />}>Settings</Sidebar.Item>
    </Sidebar>`,
    ),
    props: [
      [
        "collapsible",
        '"icon" | "offcanvas" | "none"',
        '"none"',
        "Perilaku sidebar saat diperkecil.",
      ],
      ["defaultCollapsed", "boolean", "false", "Status awal sidebar."],
      ["side", '"left" | "right"', '"left"', "Posisi sidebar."],
      ["width", "string", '"260px"', "Lebar sidebar dalam keadaan terbuka."],
    ],
    keywords: ["sidebar", "navigation", "dashboard", "menu", "app shell"],
  }),
  define({
    id: "app-bar",
    name: "App bar",
    category: "Navigation",
    description:
      "Header aplikasi untuk judul, navigasi kembali, pencarian, dan aksi kontekstual.",
    importName: "AppBar",
    code: snippet(
      "AppBar",
      `    <AppBar title="Inbox" subtitle="12 new messages">
      <AppBar.Action icon={<Search />} label="Search" />
    </AppBar>`,
    ),
    props: [
      ["title", "ReactNode", "—", "Judul halaman atau aplikasi."],
      [
        "position",
        '"static" | "sticky" | "fixed"',
        '"sticky"',
        "Perilaku posisi app bar.",
      ],
      [
        "leading",
        "ReactNode",
        "—",
        "Aksi di sisi awal seperti tombol kembali.",
      ],
      ["trailing", "ReactNode", "—", "Aksi di sisi akhir app bar."],
    ],
    keywords: ["app bar", "header", "navbar", "topbar", "mobile"],
  }),
  define({
    id: "stepper",
    name: "Stepper",
    category: "Navigation",
    description:
      "Indikator progres untuk proses bertahap seperti onboarding, checkout, dan setup.",
    importName: "Stepper",
    code: snippet(
      "Stepper",
      `    <Stepper activeStep={1}>
      <Stepper.Step label="Account" />
      <Stepper.Step label="Profile" />
      <Stepper.Step label="Review" />
    </Stepper>`,
    ),
    props: [
      ["activeStep", "number", "0", "Indeks langkah aktif."],
      [
        "orientation",
        '"horizontal" | "vertical"',
        '"horizontal"',
        "Arah susunan langkah.",
      ],
      [
        "onStepClick",
        "(step: number) => void",
        "—",
        "Callback saat langkah dipilih.",
      ],
      ["linear", "boolean", "true", "Mengharuskan langkah berurutan."],
    ],
    keywords: ["stepper", "wizard", "steps", "onboarding", "checkout"],
  }),
  define({
    id: "command-menu",
    name: "Command menu",
    category: "Navigation",
    description:
      "Command palette untuk mencari halaman dan menjalankan aksi dengan keyboard.",
    importName: "CommandMenu",
    code: snippet(
      "CommandMenu",
      `    <CommandMenu>
      <CommandMenu.Group heading="Navigation">
        <CommandMenu.Item>Go to dashboard</CommandMenu.Item>
      </CommandMenu.Group>
    </CommandMenu>`,
    ),
    props: [
      ["open", "boolean", "—", "Status command menu."],
      [
        "onOpenChange",
        "(open: boolean) => void",
        "—",
        "Callback saat status berubah.",
      ],
      [
        "placeholder",
        "string",
        '"Type a command..."',
        "Placeholder input pencarian.",
      ],
      [
        "shortcut",
        "string",
        '"mod+k"',
        "Keyboard shortcut untuk membuka menu.",
      ],
    ],
    keywords: ["command", "palette", "search", "shortcut", "keyboard"],
  }),
  define({
    id: "chip",
    name: "Chip",
    category: "Data display",
    description:
      "Token ringkas untuk filter, kategori, dan item terpilih dengan aksi hapus opsional.",
    importName: "Chip",
    code: snippet(
      "Chip",
      `    <Chip variant="accent" removable onRemove={() => removeFilter()}>
      Design system
    </Chip>`,
    ),
    props: [
      [
        "variant",
        '"neutral" | "accent" | "outline"',
        '"neutral"',
        "Gaya visual chip.",
      ],
      ["removable", "boolean", "false", "Menampilkan aksi hapus."],
      ["selected", "boolean", "false", "Menandai chip sebagai aktif."],
      ["onRemove", "() => void", "—", "Callback saat chip dihapus."],
    ],
    keywords: ["chip", "tag", "filter", "token", "removable"],
  }),
  define({
    id: "list",
    name: "List",
    category: "Data display",
    description:
      "Daftar item untuk navigasi, pengaturan, kontak, dan kumpulan konten sejenis.",
    importName: "List",
    code: snippet(
      "List",
      `    <List>
      <List.Item title="Notifications" description="Manage alerts" />
      <List.Item title="Privacy" description="Control your data" />
    </List>`,
    ),
    props: [
      ["divided", "boolean", "true", "Menampilkan pemisah antar item."],
      ["interactive", "boolean", "false", "Menambahkan hover dan focus state."],
      [
        "density",
        '"compact" | "comfortable" | "spacious"',
        '"comfortable"',
        "Mengatur kerapatan item.",
      ],
      ["asChild", "boolean", "false", "Meneruskan props ke elemen anak."],
    ],
    keywords: ["list", "menu", "items", "settings", "collection"],
  }),
  define({
    id: "stat-card",
    name: "Stat card",
    category: "Data display",
    description:
      "Kartu metrik untuk menampilkan nilai utama, perubahan, tren, dan konteks waktu.",
    importName: "StatCard",
    code: snippet(
      "StatCard",
      `    <StatCard
      label="Monthly revenue"
      value="$24,500"
      change={12.5}
      trend="up"
    />`,
    ),
    props: [
      ["label", "string", "—", "Nama metrik yang ditampilkan."],
      ["value", "ReactNode", "—", "Nilai utama metrik."],
      ["change", "number", "—", "Persentase perubahan."],
      ["trend", '"up" | "down" | "neutral"', '"neutral"', "Arah tren metrik."],
    ],
    keywords: ["stat", "metric", "analytics", "kpi", "dashboard"],
  }),
  define({
    id: "timeline",
    name: "Timeline",
    category: "Data display",
    description:
      "Urutan kejadian berdasarkan waktu untuk aktivitas, riwayat, dan pelacakan proses.",
    importName: "Timeline",
    code: snippet(
      "Timeline",
      `    <Timeline>
      <Timeline.Item title="Order placed" time="09:30" />
      <Timeline.Item title="Payment confirmed" time="09:32" />
    </Timeline>`,
    ),
    props: [
      [
        "orientation",
        '"vertical" | "horizontal"',
        '"vertical"',
        "Arah timeline.",
      ],
      ["align", '"left" | "alternate"', '"left"', "Perataan konten item."],
      ["pending", "boolean", "false", "Menambahkan item proses terakhir."],
      ["reverse", "boolean", "false", "Membalik urutan kejadian."],
    ],
    keywords: ["timeline", "activity", "history", "events", "tracking"],
  }),
  define({
    id: "calendar",
    name: "Calendar",
    category: "Data display",
    description:
      "Tampilan kalender bulanan untuk jadwal, event, dan ketersediaan tanggal.",
    status: "Beta",
    importName: "Calendar",
    code: snippet(
      "Calendar",
      `    <Calendar
      mode="single"
      selected={date}
      onSelect={setDate}
      events={events}
    />`,
    ),
    props: [
      [
        "mode",
        '"single" | "range" | "multiple"',
        '"single"',
        "Mode pemilihan tanggal.",
      ],
      ["selected", "Date | DateRange", "—", "Tanggal yang dipilih."],
      [
        "events",
        "CalendarEvent[]",
        "[]",
        "Event yang ditampilkan pada kalender.",
      ],
      ["weekStartsOn", "0 | 1", "1", "Hari awal minggu."],
    ],
    keywords: ["calendar", "schedule", "event", "date", "month"],
  }),
  define({
    id: "rating",
    name: "Rating",
    category: "Data display",
    description:
      "Penilaian berbasis bintang dengan mode baca, interaktif, dan half-value.",
    importName: "Rating",
    code: snippet(
      "Rating",
      `    <Rating defaultValue={4} max={5} label="Product rating" />`,
    ),
    props: [
      ["value", "number", "—", "Nilai rating saat ini."],
      ["max", "number", "5", "Jumlah simbol rating."],
      ["allowHalf", "boolean", "false", "Mengizinkan nilai setengah."],
      ["readOnly", "boolean", "false", "Menonaktifkan interaksi rating."],
    ],
    keywords: ["rating", "stars", "review", "score", "feedback"],
  }),
  define({
    id: "carousel",
    name: "Carousel",
    category: "Data display",
    description:
      "Deretan konten horizontal dengan navigasi, indikator, swipe, dan loop opsional.",
    importName: "Carousel",
    code: snippet(
      "Carousel",
      `    <Carousel loop>
      <Carousel.Item>First slide</Carousel.Item>
      <Carousel.Item>Second slide</Carousel.Item>
    </Carousel>`,
    ),
    props: [
      ["loop", "boolean", "false", "Mengulang slide setelah slide terakhir."],
      ["autoPlay", "boolean", "false", "Memutar slide secara otomatis."],
      [
        "orientation",
        '"horizontal" | "vertical"',
        '"horizontal"',
        "Arah perpindahan slide.",
      ],
      ["showIndicators", "boolean", "true", "Menampilkan indikator slide."],
    ],
    keywords: ["carousel", "slider", "gallery", "slides", "swipe"],
  }),
  define({
    id: "chart",
    name: "Chart",
    category: "Data display",
    description:
      "Visualisasi data line, bar, area, dan donut dengan tooltip dan responsive layout.",
    status: "Beta",
    importName: "Chart",
    code: snippet(
      "Chart",
      `    <Chart
      type="area"
      data={analytics}
      xKey="month"
      series={[{ key: "revenue", label: "Revenue" }]}
    />`,
    ),
    props: [
      [
        "type",
        '"line" | "bar" | "area" | "donut"',
        '"line"',
        "Jenis visualisasi data.",
      ],
      [
        "data",
        "Record<string, unknown>[]",
        "[]",
        "Dataset yang divisualisasikan.",
      ],
      ["series", "ChartSeries[]", "[]", "Konfigurasi seri data."],
      ["showLegend", "boolean", "true", "Menampilkan legenda grafik."],
    ],
    keywords: ["chart", "graph", "analytics", "line", "bar", "donut"],
  }),
  define({
    id: "empty-state",
    name: "Empty state",
    category: "Feedback",
    description:
      "Pesan ketika belum ada data, hasil pencarian kosong, atau fitur belum digunakan.",
    importName: "EmptyState",
    code: snippet(
      "EmptyState",
      `    <EmptyState
      title="No projects yet"
      description="Create your first project to get started."
      action={<Button>Create project</Button>}
    />`,
    ),
    props: [
      ["title", "string", "—", "Judul kondisi kosong."],
      ["description", "string", "—", "Penjelasan dan arahan berikutnya."],
      ["icon", "ReactNode", "—", "Ilustrasi atau ikon pendukung."],
      ["action", "ReactNode", "—", "Aksi utama untuk mengubah kondisi kosong."],
    ],
    keywords: [
      "empty",
      "no results",
      "zero state",
      "placeholder",
      "onboarding",
    ],
  }),
  define({
    id: "spinner",
    name: "Spinner",
    category: "Feedback",
    description:
      "Indikator loading untuk proses singkat dengan ukuran dan accessible label.",
    importName: "Spinner",
    code: snippet(
      "Spinner",
      `    <Spinner size="md" label="Loading projects" />`,
    ),
    props: [
      ["size", '"sm" | "md" | "lg"', '"md"', "Ukuran indikator loading."],
      ["label", "string", '"Loading"', "Label untuk screen reader."],
      [
        "color",
        '"current" | "accent" | "muted"',
        '"current"',
        "Warna indikator.",
      ],
      ["thickness", "number", "2", "Ketebalan garis spinner."],
    ],
    keywords: ["spinner", "loading", "loader", "pending", "progress"],
  }),
  define({
    id: "banner",
    name: "Banner",
    category: "Feedback",
    description:
      "Pesan tingkat halaman untuk informasi penting yang perlu bertahan lebih lama.",
    importName: "Banner",
    code: snippet(
      "Banner",
      `    <Banner variant="info" dismissible>
      Scheduled maintenance on Sunday at 02:00 UTC.
    </Banner>`,
    ),
    props: [
      [
        "variant",
        '"info" | "success" | "warning" | "danger"',
        '"info"',
        "Warna semantik banner.",
      ],
      ["dismissible", "boolean", "false", "Menampilkan tombol tutup."],
      ["action", "ReactNode", "—", "Aksi terkait pesan banner."],
      ["sticky", "boolean", "false", "Menempel di bagian atas viewport."],
    ],
    keywords: ["banner", "announcement", "notice", "alert", "page"],
  }),
  define({
    id: "drawer",
    name: "Drawer",
    category: "Overlays",
    description:
      "Panel dari tepi layar untuk navigasi, filter, detail, dan bottom sheet mobile.",
    importName: "Drawer",
    code: snippet(
      "Drawer",
      `    <Drawer side="right">
      <Drawer.Trigger>Open filters</Drawer.Trigger>
      <Drawer.Content>
        <Drawer.Title>Filters</Drawer.Title>
      </Drawer.Content>
    </Drawer>`,
    ),
    props: [
      [
        "side",
        '"top" | "right" | "bottom" | "left"',
        '"right"',
        "Arah panel muncul.",
      ],
      ["open", "boolean", "—", "Status drawer untuk mode terkontrol."],
      [
        "onOpenChange",
        "(open: boolean) => void",
        "—",
        "Callback saat status berubah.",
      ],
      [
        "size",
        '"sm" | "md" | "lg" | "full"',
        '"md"',
        "Lebar atau tinggi drawer.",
      ],
    ],
    keywords: ["drawer", "sheet", "bottom sheet", "sidebar", "panel"],
  }),
  define({
    id: "popover",
    name: "Popover",
    category: "Overlays",
    description:
      "Konten mengambang yang dipicu interaksi untuk detail, form singkat, dan quick actions.",
    importName: "Popover",
    code: snippet(
      "Popover",
      `    <Popover>
      <Popover.Trigger>View profile</Popover.Trigger>
      <Popover.Content>Profile details</Popover.Content>
    </Popover>`,
    ),
    props: [
      ["open", "boolean", "—", "Status popover."],
      [
        "onOpenChange",
        "(open: boolean) => void",
        "—",
        "Callback saat status berubah.",
      ],
      [
        "side",
        '"top" | "right" | "bottom" | "left"',
        '"bottom"',
        "Posisi konten.",
      ],
      [
        "align",
        '"start" | "center" | "end"',
        '"center"',
        "Perataan terhadap trigger.",
      ],
    ],
    keywords: ["popover", "floating", "quick action", "profile", "overlay"],
  }),
  define({
    id: "context-menu",
    name: "Context menu",
    category: "Overlays",
    description:
      "Menu klik kanan untuk aksi kontekstual pada item, canvas, atau area kerja.",
    importName: "ContextMenu",
    code: snippet(
      "ContextMenu",
      `    <ContextMenu>
      <ContextMenu.Trigger>Right-click this card</ContextMenu.Trigger>
      <ContextMenu.Content>
        <ContextMenu.Item>Duplicate</ContextMenu.Item>
        <ContextMenu.Item destructive>Delete</ContextMenu.Item>
      </ContextMenu.Content>
    </ContextMenu>`,
    ),
    props: [
      [
        "onOpenChange",
        "(open: boolean) => void",
        "—",
        "Callback saat menu berubah status.",
      ],
      ["modal", "boolean", "true", "Mengunci interaksi di luar menu."],
      ["alignOffset", "number", "0", "Offset perataan menu."],
      ["collisionPadding", "number", "8", "Jarak aman dari tepi viewport."],
    ],
    keywords: ["context menu", "right click", "actions", "menu", "desktop"],
  }),
  define({
    id: "divider",
    name: "Divider",
    category: "Layout",
    description:
      "Pemisah visual horizontal atau vertikal untuk mengelompokkan konten terkait.",
    importName: "Divider",
    code: snippet("Divider", `    <Divider label="or continue with" />`),
    props: [
      [
        "orientation",
        '"horizontal" | "vertical"',
        '"horizontal"',
        "Arah garis pemisah.",
      ],
      ["label", "ReactNode", "—", "Konten opsional di tengah divider."],
      ["variant", '"solid" | "dashed"', '"solid"', "Gaya garis pemisah."],
      [
        "decorative",
        "boolean",
        "true",
        "Menyembunyikan divider dari screen reader.",
      ],
    ],
    keywords: ["divider", "separator", "line", "layout", "spacing"],
  }),
  define({
    id: "scroll-area",
    name: "Scroll area",
    category: "Layout",
    description:
      "Area scroll kustom yang konsisten lintas browser dengan scrollbar yang dapat diatur.",
    importName: "ScrollArea",
    code: snippet(
      "ScrollArea",
      `    <ScrollArea maxHeight={320} className="rounded-xl border">
      <LongContent />
    </ScrollArea>`,
    ),
    props: [
      [
        "orientation",
        '"vertical" | "horizontal" | "both"',
        '"vertical"',
        "Arah scrolling.",
      ],
      ["maxHeight", "string | number", "—", "Batas tinggi area scroll."],
      ["scrollbarSize", '"sm" | "md"', '"sm"', "Ukuran scrollbar kustom."],
      [
        "type",
        '"auto" | "always" | "hover"',
        '"hover"',
        "Kapan scrollbar ditampilkan.",
      ],
    ],
    keywords: ["scroll", "scrollbar", "overflow", "layout", "panel"],
  }),
  define({
    id: "stack",
    name: "Stack",
    category: "Layout",
    description:
      "Primitive flex untuk menyusun elemen vertical atau horizontal dengan gap konsisten.",
    importName: "Stack",
    code: snippet(
      "Stack",
      `    <Stack direction="row" gap="md" align="center">
      <Avatar fallback="AN" />
      <Text>Anisa Nuraini</Text>
    </Stack>`,
    ),
    props: [
      ["direction", '"row" | "column"', '"column"', "Arah susunan elemen."],
      [
        "gap",
        '"xs" | "sm" | "md" | "lg" | "xl"',
        '"md"',
        "Jarak antar elemen.",
      ],
      ["align", 'CSSProperties["alignItems"]', "—", "Perataan cross axis."],
      [
        "justify",
        'CSSProperties["justifyContent"]',
        "—",
        "Perataan main axis.",
      ],
    ],
    keywords: ["stack", "flex", "layout", "spacing", "primitive"],
  }),
  define({
    id: "grid",
    name: "Grid",
    category: "Layout",
    description:
      "Layout responsif berbasis CSS Grid untuk menyusun konten dalam kolom dan baris.",
    importName: "Grid",
    code: snippet(
      "Grid",
      `    <Grid columns={{ base: 1, md: 2, lg: 3 }} gap="lg">
      <Card>Analytics</Card>
      <Card>Customers</Card>
      <Card>Revenue</Card>
    </Grid>`,
    ),
    props: [
      [
        "columns",
        "number | ResponsiveValue",
        "1",
        "Jumlah kolom pada setiap breakpoint.",
      ],
      ["gap", "string | number", '"md"', "Jarak antar grid item."],
      ["minItemWidth", "string", "—", "Lebar minimum untuk auto-fit grid."],
      [
        "align",
        '"start" | "center" | "end" | "stretch"',
        '"stretch"',
        "Perataan item secara vertikal.",
      ],
    ],
    keywords: ["grid", "layout", "columns", "responsive", "primitive"],
  }),
  define({
    id: "app-shell",
    name: "App shell",
    category: "Layout",
    description:
      "Kerangka aplikasi lengkap yang menggabungkan sidebar, app bar, konten, dan mobile nav.",
    status: "Beta",
    importName: "AppShell",
    code: snippet(
      "AppShell",
      `    <AppShell
      sidebar={<Sidebar />}
      header={<AppBar title="Dashboard" />}
      mobileNav={<MobileNav />}
    >
      <PageContent />
    </AppShell>`,
    ),
    props: [
      ["sidebar", "ReactNode", "—", "Navigasi utama untuk desktop."],
      ["header", "ReactNode", "—", "Header aplikasi atau halaman."],
      ["mobileNav", "ReactNode", "—", "Navigasi bawah untuk mobile."],
      ["maxWidth", "string", '"1440px"', "Batas lebar konten utama."],
    ],
    keywords: ["app shell", "layout", "dashboard", "sidebar", "application"],
  }),
  define({
    id: "accent-switcher",
    name: "Accent switcher",
    category: "Theme",
    description:
      "Pemilih warna aksen global dengan preset yang aksesibel, persistensi, dan dukungan light/dark mode.",
    importName: "AccentSwitcher",
    code: snippet(
      "AccentSwitcher",
      `    <AccentSwitcher
      defaultValue="blue"
      showLabels
      onValueChange={(accent) => console.log(accent)}
    />`,
    ),
    props: [
      [
        "value",
        '"blue" | "violet" | "emerald" | "rose" | "orange"',
        "—",
        "Aksen aktif untuk mode terkontrol.",
      ],
      [
        "defaultValue",
        "Accent",
        '"blue"',
        "Aksen awal untuk mode uncontrolled.",
      ],
      [
        "onValueChange",
        "(accent: Accent) => void",
        "—",
        "Callback saat warna aksen berubah.",
      ],
      [
        "showLabels",
        "boolean",
        "false",
        "Menampilkan nama preset di bawah swatch.",
      ],
    ],
    keywords: [
      "theme",
      "accent",
      "color",
      "personalization",
      "dark mode",
      "branding",
    ],
  }),
];
