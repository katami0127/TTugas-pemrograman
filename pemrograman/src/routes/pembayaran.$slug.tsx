import { createFileRoute, Link, notFound, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import {
  ChevronLeft,
  CalendarDays,
  Users,
  ShieldCheck,
  CreditCard,
  Wallet,
  Building2,
  CheckCircle2,
  MapPin,
  Download,
  Tag,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import { destinasiList, formatRupiah, type Destinasi } from "@/lib/destinasi";

export const Route = createFileRoute("/pembayaran/$slug")({
  head: ({ params }) => {
    const destinasi = destinasiList.find((d) => d.slug === params.slug);
    return {
      meta: [
        {
          title: destinasi
            ? `Pembayaran ${destinasi.nama} | Destinasi Impian`
            : "Pembayaran | Destinasi Impian",
        },
        {
          name: "description",
          content: destinasi
            ? `Selesaikan pemesanan paket wisata ${destinasi.nama} dengan pembayaran aman.`
            : "Halaman pembayaran pemesanan wisata.",
        },
        { name: "robots", content: "noindex" },
      ],
    };
  },
  loader: ({ params }) => {
    const destinasi = destinasiList.find((d) => d.slug === params.slug);
    if (!destinasi) {
      throw notFound();
    }
    return { destinasi };
  },
  notFoundComponent: () => (
    <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 text-center">
      <h1 className="text-6xl font-bold text-foreground">404</h1>
      <h2 className="mt-4 text-xl font-semibold text-foreground">Destinasi tidak ditemukan</h2>
      <p className="mt-2 text-sm text-muted-foreground">Paket yang ingin kamu bayar tidak tersedia.</p>
      <Button asChild className="mt-6 rounded-full">
        <Link to="/">Kembali ke Beranda</Link>
      </Button>
    </div>
  ),
  component: PembayaranPage,
});

type Metode = "transfer" | "ewallet" | "kartu";

const metodePembayaran: { id: Metode; label: string; deskripsi: string; icon: typeof Wallet }[] = [
  { id: "transfer", label: "Transfer Bank", deskripsi: "BCA, Mandiri, BNI, BRI", icon: Building2 },
  { id: "ewallet", label: "E-Wallet", deskripsi: "GoPay, OVO, DANA, ShopeePay", icon: Wallet },
  { id: "kartu", label: "Kartu Kredit/Debit", deskripsi: "Visa, Mastercard, JCB", icon: CreditCard },
];

const BIAYA_LAYANAN = 25000;
const NOMOR_REKENING = "29324883873";
const NAMA_REKENING = "PT Destinasi Impian";
const BANK_REKENING = "Bank BCA";

// Diskon grup otomatis: 10% untuk 4+ orang.
const DISKON_MIN_ORANG = 4;
const DISKON_PERSEN = 10;

function hitungRincian(destinasi: Destinasi, jumlah: number) {
  const subtotal = destinasi.harga * jumlah;
  const dapatDiskon = jumlah >= DISKON_MIN_ORANG;
  const diskon = dapatDiskon ? Math.round((subtotal * DISKON_PERSEN) / 100) : 0;
  const total = subtotal - diskon + BIAYA_LAYANAN;
  return { subtotal, dapatDiskon, diskon, total };
}

interface DataStruk {
  kodePesanan: string;
  nama: string;
  email: string;
  telepon: string;
  alamat: string;
  tanggal: string;
  jumlah: number;
  metode: string;
  destinasi: Destinasi;
  subtotal: number;
  diskon: number;
  total: number;
}

async function unduhStruk(data: DataStruk) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const pageW = doc.internal.pageSize.getWidth();
  const marginX = 48;
  let y = 56;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text("Destinasi Impian", marginX, y);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(120);
  doc.text("Struk Pembayaran", marginX, y + 18);
  doc.setTextColor(0);

  doc.setFontSize(10);
  doc.text(`Kode Pesanan: ${data.kodePesanan}`, pageW - marginX, y, { align: "right" });
  doc.text(
    `Tanggal Cetak: ${new Date().toLocaleDateString("id-ID")}`,
    pageW - marginX,
    y + 16,
    { align: "right" },
  );

  y += 44;
  doc.setDrawColor(220);
  doc.line(marginX, y, pageW - marginX, y);
  y += 28;

  const row = (label: string, value: string, bold = false) => {
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.setFontSize(11);
    doc.setTextColor(bold ? 0 : 90);
    doc.text(label, marginX, y);
    doc.setTextColor(0);
    doc.setFont("helvetica", bold ? "bold" : "normal");
    doc.text(value, pageW - marginX, y, { align: "right" });
    y += 22;
  };

  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("Data Pemesan", marginX, y);
  y += 22;
  row("Nama", data.nama);
  row("Email", data.email);
  row("No. Telepon", data.telepon);
  row("Alamat", data.alamat);

  y += 8;
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("Detail Perjalanan", marginX, y);
  y += 22;
  row("Destinasi", `${data.destinasi.nama} (${data.destinasi.lokasi})`);
  row("Tanggal Keberangkatan", data.tanggal);
  row("Jumlah Peserta", `${data.jumlah} orang`);
  row("Metode Pembayaran", data.metode);

  y += 8;
  doc.setDrawColor(220);
  doc.line(marginX, y, pageW - marginX, y);
  y += 28;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("Rincian Biaya", marginX, y);
  y += 22;
  row(
    `${formatRupiah(data.destinasi.harga)} x ${data.jumlah} orang`,
    formatRupiah(data.subtotal),
  );
  if (data.diskon > 0) {
    row(`Diskon grup (${DISKON_PERSEN}%)`, `- ${formatRupiah(data.diskon)}`);
  }
  row("Biaya layanan", formatRupiah(BIAYA_LAYANAN));
  y += 4;
  doc.setDrawColor(220);
  doc.line(marginX, y, pageW - marginX, y);
  y += 24;
  row("TOTAL DIBAYAR", formatRupiah(data.total), true);

  y += 20;
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.setTextColor(130);
  doc.text(
    "Terima kasih telah memesan bersama Destinasi Impian. Struk ini adalah bukti pembayaran yang sah.",
    marginX,
    y,
    { maxWidth: pageW - marginX * 2 },
  );

  doc.save(`Struk-${data.kodePesanan}.pdf`);
}
async function kirimKeSheet(data: any) {
  const URL =
    "https://script.google.com/macros/s/AKfycbxg7NaExaRhTWYfqSvFfZmYZbyXewSgqBK0cyJOsanmR5GJx3bg5Wauu8ctnsjdy_fM/exec";

  await fetch(URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(data),
  });
}

function PembayaranPage() {
  const { destinasi } = Route.useLoaderData();
  const navigate = useNavigate();

  const [nama, setNama] = useState("");
  const [email, setEmail] = useState("");
  const [telepon, setTelepon] = useState("");
  const [alamat, setAlamat] = useState("");
  const [tanggal, setTanggal] = useState("");
  const [jumlah, setJumlah] = useState(2);
  const [metode, setMetode] = useState<Metode>("transfer");
  const [submitting, setSubmitting] = useState(false);
  const [sukses, setSukses] = useState(false);
  const [showError, setShowError] = useState(false);
  const [struk, setStruk] = useState<DataStruk | null>(null);

  const { subtotal, dapatDiskon, diskon, total } = hitungRincian(destinasi, jumlah);

  const errors = {
    nama: nama.trim().length > 1 ? "" : "Nama lengkap wajib diisi.",
    email: /^\S+@\S+\.\S+$/.test(email) ? "" : "Email tidak valid.",
    telepon: telepon.trim().length >= 8 ? "" : "Nomor telepon wajib diisi (min. 8 digit).",
    alamat: alamat.trim().length > 4 ? "" : "Alamat lengkap wajib diisi.",
    tanggal: tanggal !== "" ? "" : "Tanggal keberangkatan wajib diisi.",
    jumlah: jumlah >= 1 ? "" : "Jumlah peserta minimal 1 orang.",
  };
  const formValid = Object.values(errors).every((e) => e === "");

  const metodeLabel = metodePembayaran.find((m) => m.id === metode)?.label ?? "";
async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!formValid) {
      setShowError(true);
      return;
    }
    setShowError(false);
    setSubmitting(true);
    const kodePesanan = `DI-${destinasi.slug.slice(0, 3).toUpperCase()}-${Date.now()
      .toString()
      .slice(-6)}`;
    setTimeout(async () => {
      setSubmitting(false);
      setStruk({
        kodePesanan,
        nama,
        email,
        telepon,
        alamat,
        tanggal,
        jumlah,
        metode: metodeLabel,
        destinasi,
        subtotal,
        diskon,
        total,
      });
const dataSheet = {
    kodePesanan,
    nama,
    email,
    telepon,
    alamat,
    tanggal,
    jumlah,
    metode: metodeLabel,
    destinasi: destinasi.nama,
    subtotal,
    diskon,
    total,
  };

  await kirimKeSheet(dataSheet);

  setSukses(true);
}, 1400);
}

  function fieldError(key: keyof typeof errors) {
    if (!showError || !errors[key]) return null;
    return <p className="text-xs font-medium text-destructive">{errors[key]}</p>;
  }

  if (sukses && struk) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-background px-4 py-12 text-center">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-primary/15">
          <CheckCircle2 className="h-12 w-12 text-primary" />
        </div>
        <h1 className="mt-6 text-2xl font-extrabold text-foreground sm:text-3xl">
          Pembayaran Berhasil!
        </h1>
        <p className="mt-2 max-w-md text-sm text-muted-foreground">
          Terima kasih, {struk.nama.split(" ")[0]}. Pemesanan paket wisata{" "}
          <span className="font-semibold text-foreground">{struk.destinasi.nama}</span> telah kami
          terima. Detail perjalanan dikirim ke {struk.email}.
        </p>
        <div className="mt-6 w-full max-w-sm rounded-2xl border border-border bg-card p-5 text-left">
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Kode Pesanan</span>
            <span className="font-semibold text-foreground">{struk.kodePesanan}</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Tanggal</span>
            <span className="font-semibold text-foreground">{struk.tanggal}</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Jumlah Peserta</span>
            <span className="font-semibold text-foreground">{struk.jumlah} orang</span>
          </div>
          <Separator className="my-3" />
          <div className="flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Subtotal</span>
            <span className="font-medium text-foreground">{formatRupiah(struk.subtotal)}</span>
          </div>
          {struk.diskon > 0 && (
            <div className="mt-1 flex items-center justify-between text-sm">
              <span className="text-muted-foreground">Diskon grup</span>
              <span className="font-medium text-primary">- {formatRupiah(struk.diskon)}</span>
            </div>
          )}
          <div className="mt-1 flex items-center justify-between text-sm">
            <span className="text-muted-foreground">Biaya layanan</span>
            <span className="font-medium text-foreground">{formatRupiah(BIAYA_LAYANAN)}</span>
          </div>
          <Separator className="my-3" />
          <div className="flex items-center justify-between">
            <span className="text-sm font-medium text-foreground">Total Dibayar</span>
            <span className="text-lg font-extrabold text-primary">{formatRupiah(struk.total)}</span>
          </div>
        </div>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <Button className="rounded-full" onClick={() => unduhStruk(struk)}>
            <Download className="h-4 w-4" />
            Unduh Struk (PDF)
          </Button>
          <Button asChild variant="outline" className="rounded-full">
            <Link to="/">Kembali ke Beranda</Link>
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold text-foreground">
            <span className="text-primary">✦</span>
            Destinasi Impian
          </Link>
          <Button
            size="sm"
            variant="outline"
            className="rounded-full"
            onClick={() =>
              navigate({ to: "/destinasi/$slug", params: { slug: destinasi.slug } })
            }
          >
            <ChevronLeft className="h-4 w-4" />
            Kembali
          </Button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-6">
          <h1 className="text-2xl font-extrabold text-foreground sm:text-3xl">Pembayaran</h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Lengkapi data dan pilih metode pembayaran untuk menyelesaikan pemesanan.
          </p>
        </div>

        <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Left: form */}
          <div className="space-y-6 lg:col-span-2">
            {/* Data Pemesan */}
            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <h2 className="text-lg font-bold text-foreground">Data Pemesan</h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="nama">Nama Lengkap</Label>
                    <Input
                      id="nama"
                      placeholder="Nama sesuai identitas"
                      value={nama}
                      onChange={(e) => setNama(e.target.value)}
                    />
                    {fieldError("nama")}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="email">Email</Label>
                    <Input
                      id="email"
                      type="email"
                      placeholder="nama@email.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                    />
                    {fieldError("email")}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="telepon">No. Telepon</Label>
                    <Input
                      id="telepon"
                      type="tel"
                      placeholder="08xxxxxxxxxx"
                      value={telepon}
                      onChange={(e) => setTelepon(e.target.value)}
                    />
                    {fieldError("telepon")}
                  </div>
                  <div className="space-y-2 sm:col-span-2">
                    <Label htmlFor="alamat">
                      <MapPin className="mr-1 inline h-4 w-4 text-primary" />
                      Alamat Lengkap
                    </Label>
                    <Input
                      id="alamat"
                      placeholder="Jalan, nomor, kota, kode pos"
                      value={alamat}
                      onChange={(e) => setAlamat(e.target.value)}
                    />
                    {fieldError("alamat")}
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Detail Perjalanan */}
            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <h2 className="text-lg font-bold text-foreground">Detail Perjalanan</h2>
                <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="tanggal">
                      <CalendarDays className="mr-1 inline h-4 w-4 text-primary" />
                      Tanggal Keberangkatan
                    </Label>
                    <Input
                      id="tanggal"
                      type="date"
                      value={tanggal}
                      onChange={(e) => setTanggal(e.target.value)}
                    />
                    {fieldError("tanggal")}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="jumlah">
                      <Users className="mr-1 inline h-4 w-4 text-primary" />
                      Jumlah Peserta
                    </Label>
                    <Input
                      id="jumlah"
                      type="number"
                      min={1}
                      max={20}
                      value={jumlah}
                      onChange={(e) => setJumlah(Math.max(1, Number(e.target.value) || 1))}
                    />
                    {fieldError("jumlah")}
                    <p className="text-xs text-muted-foreground">
                      Pesan {DISKON_MIN_ORANG}+ orang dan dapatkan diskon grup {DISKON_PERSEN}%.
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Metode Pembayaran */}
            <Card className="border-border bg-card">
              <CardContent className="p-6">
                <h2 className="text-lg font-bold text-foreground">Metode Pembayaran</h2>
                <div className="mt-4 space-y-3">
                  {metodePembayaran.map((m) => {
                    const Icon = m.icon;
                    const aktif = metode === m.id;
                    return (
                      <button
                        type="button"
                        key={m.id}
                        onClick={() => setMetode(m.id)}
                        className={`flex w-full items-center gap-4 rounded-xl border p-4 text-left transition-colors ${
                          aktif
                            ? "border-primary bg-primary/5 ring-1 ring-primary"
                            : "border-border bg-background hover:border-primary/50"
                        }`}
                      >
                        <span
                          className={`flex h-10 w-10 items-center justify-center rounded-lg ${
                            aktif ? "bg-primary text-primary-foreground" : "bg-muted text-foreground"
                          }`}
                        >
                          <Icon className="h-5 w-5" />
                        </span>
                        <span className="flex-1">
                          <span className="block text-sm font-semibold text-foreground">
                            {m.label}
                          </span>
                          <span className="block text-xs text-muted-foreground">{m.deskripsi}</span>
                        </span>
                        <span
                          className={`flex h-5 w-5 items-center justify-center rounded-full border ${
                            aktif ? "border-primary bg-primary" : "border-muted-foreground/40"
                          }`}
                        >
                          {aktif && <span className="h-2 w-2 rounded-full bg-primary-foreground" />}
                        </span>
                      </button>
                    );
                  })}
                </div>

                {metode === "transfer" && (
                  <div className="mt-4 rounded-xl border border-primary/30 bg-primary/5 p-4">
                    <p className="text-sm font-semibold text-foreground">
                      Transfer ke rekening berikut
                    </p>
                    <div className="mt-3 space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Bank</span>
                        <span className="font-medium text-foreground">{BANK_REKENING}</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">No. Rekening</span>
                        <span className="font-bold tracking-wider text-primary">
                          {NOMOR_REKENING}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Atas Nama</span>
                        <span className="font-medium text-foreground">{NAMA_REKENING}</span>
                      </div>
                    </div>

                    <Separator className="my-3" />

                    {/* Ringkasan harga lengkap sebelum konfirmasi transfer */}
                    <p className="text-sm font-semibold text-foreground">Rincian Pembayaran</p>
                    <div className="mt-2 space-y-2 text-sm">
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Harga per orang</span>
                        <span className="font-medium text-foreground">
                          {formatRupiah(destinasi.harga)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Jumlah orang</span>
                        <span className="font-medium text-foreground">{jumlah} orang</span>
                      </div>
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Subtotal</span>
                        <span className="font-medium text-foreground">{formatRupiah(subtotal)}</span>
                      </div>
                      {diskon > 0 && (
                        <div className="flex items-center justify-between">
                          <span className="flex items-center gap-1 text-muted-foreground">
                            <Tag className="h-3.5 w-3.5 text-primary" />
                            Diskon grup ({DISKON_PERSEN}%)
                          </span>
                          <span className="font-medium text-primary">
                            - {formatRupiah(diskon)}
                          </span>
                        </div>
                      )}
                      <div className="flex items-center justify-between">
                        <span className="text-muted-foreground">Biaya layanan</span>
                        <span className="font-medium text-foreground">
                          {formatRupiah(BIAYA_LAYANAN)}
                        </span>
                      </div>
                      <Separator className="my-2" />
                      <div className="flex items-center justify-between">
                        <span className="font-semibold text-foreground">Jumlah Transfer</span>
                        <span className="font-bold text-primary">{formatRupiah(total)}</span>
                      </div>
                    </div>
                    <p className="mt-3 text-xs text-muted-foreground">
                      Untuk {jumlah} orang. Transfer sesuai nominal agar pesanan otomatis
                      terverifikasi.
                    </p>
                  </div>
                )}
              </CardContent>
            </Card>
          </div>

          {/* Right: summary */}
          <div>
            <Card className="sticky top-24 border-border bg-card">
              <CardContent className="p-6">
                <h2 className="text-lg font-bold text-foreground">Ringkasan Pesanan</h2>

                <div className="mt-4 flex gap-3">
                  <img
                    src={destinasi.gambar}
                    alt={destinasi.nama}
                    width={80}
                    height={80}
                    className="h-20 w-20 shrink-0 rounded-xl object-cover"
                  />
                  <div className="min-w-0">
                    <Badge className="mb-1 bg-primary text-primary-foreground">
                      {destinasi.kategori}
                    </Badge>
                    <p className="truncate font-bold text-foreground">{destinasi.nama}</p>
                    <p className="flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3" />
                      {destinasi.lokasi}
                    </p>
                  </div>
                </div>

                <Separator className="my-4" />

                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Harga per orang</span>
                    <span className="font-medium text-foreground">
                      {formatRupiah(destinasi.harga)}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">
                      {formatRupiah(destinasi.harga)} × {jumlah} orang
                    </span>
                    <span className="font-medium text-foreground">{formatRupiah(subtotal)}</span>
                  </div>
                  {diskon > 0 && (
                    <div className="flex justify-between">
                      <span className="flex items-center gap-1 text-muted-foreground">
                        <Tag className="h-3.5 w-3.5 text-primary" />
                        Diskon grup ({DISKON_PERSEN}%)
                      </span>
                      <span className="font-medium text-primary">- {formatRupiah(diskon)}</span>
                    </div>
                  )}
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Biaya layanan</span>
                    <span className="font-medium text-foreground">{formatRupiah(BIAYA_LAYANAN)}</span>
                  </div>
                </div>

                {!dapatDiskon && (
                  <p className="mt-3 flex items-center gap-1.5 rounded-lg bg-muted/60 p-2 text-xs text-muted-foreground">
                    <Tag className="h-3.5 w-3.5 text-primary" />
                    Tambah jadi {DISKON_MIN_ORANG} orang untuk diskon {DISKON_PERSEN}%.
                  </p>
                )}

                <Separator className="my-4" />

                <div className="flex items-center justify-between">
                  <span className="font-semibold text-foreground">Total</span>
                  <span className="text-xl font-extrabold text-primary">{formatRupiah(total)}</span>
                </div>

                <Button
                  type="submit"
                  disabled={submitting}
                  className="mt-5 w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  {submitting ? "Memproses..." : `Bayar ${formatRupiah(total)}`}
                </Button>

                {showError && !formValid && (
                  <p className="mt-3 text-center text-xs font-medium text-destructive">
                    Mohon lengkapi data yang ditandai sebelum melanjutkan.
                  </p>
                )}

                <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-muted-foreground">
                  <ShieldCheck className="h-4 w-4 text-primary" />
                  Pembayaran aman & terenkripsi
                </p>
              </CardContent>
            </Card>
          </div>
        </form>
      </main>
    </div>
  );
}
