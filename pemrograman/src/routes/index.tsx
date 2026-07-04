import { createFileRoute, Link } from "@tanstack/react-router";
import { useMemo, useState } from "react";
import { MapPin, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import {
  type Category,
  destinasiList,
  formatRupiah,
  kategoriList,
} from "@/lib/destinasi";
import heroBg from "@/assets/hero-bg.jpg";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Destinasi Impian | Jelajahi Keindahan Indonesia" },
      { name: "description", content: "Temukan destinasi wisata terbaik Indonesia dengan harga terjangkau. Pesan liburan impianmu sekarang!" },
      { property: "og:title", content: "Destinasi Impian | Jelajahi Keindahan Indonesia" },
      { property: "og:description", content: "Temukan destinasi wisata terbaik Indonesia dengan harga terjangkau. Pesan liburan impianmu sekarang!" },
    ],
  }),
  component: Index,
});

function Index() {
  const [activeKategori, setActiveKategori] = useState<Category>("Semua");
  const [searchQuery, setSearchQuery] = useState("");

  const filteredDestinasi = useMemo(() => {
    return destinasiList.filter((d) => {
      // Search always spans all categories for better discoverability.
      const matchesSearch =
        d.nama.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.lokasi.toLowerCase().includes(searchQuery.toLowerCase()) ||
        d.deskripsi.toLowerCase().includes(searchQuery.toLowerCase());
      if (!matchesSearch) return false;
      // When no search is active, respect the selected category.
      if (searchQuery.trim() === "") {
        return activeKategori === "Semua" || d.kategori === activeKategori;
      }
      return true;
    });
  }, [activeKategori, searchQuery]);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold text-foreground">
            <span className="text-primary">✦</span>
            Destinasi Impian
          </Link>

          <div className="hidden md:block">
            <h1 className="text-sm font-bold uppercase tracking-widest text-foreground lg:text-base">
              Jelajahi Keindahan Indonesia
            </h1>
          </div>

          <nav className="flex items-center gap-4 text-sm font-medium">
            <Link to="/" className="hidden text-foreground hover:text-primary sm:block">
              Destinasi Impian
            </Link>
            <Button asChild size="sm" className="rounded-full px-4">
              <Link to="/">Pesan Sekarang</Link>
            </Button>
          </nav>
        </div>
      </header>

      {/* Hero */}
      <section
        className="relative overflow-hidden bg-cover bg-center py-16 sm:py-24"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-background/30 via-background/10 to-background" />
        <div className="relative mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <Badge
            variant="outline"
            className="mb-4 border-primary/40 bg-primary/10 text-primary-foreground hover:bg-primary/20"
          >
            #LiburanImpian
          </Badge>
          <h2 className="text-3xl font-extrabold uppercase tracking-tight text-foreground sm:text-4xl md:text-5xl lg:text-6xl">
            Jelajahi Keindahan Indonesia
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-base text-muted-foreground sm:text-lg">
            Temukan destinasi wisata terbaik dari Sabang sampai Merauke. Nikmati
            keindahan alam, budaya, dan petualangan tak terlupakan.
          </p>
        </div>
      </section>

      {/* Filters */}
      <section className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex flex-wrap items-center gap-2">
            <span className="text-sm font-medium text-foreground">Kategori:</span>
            {kategoriList.map((kategori) => (
              <button
                key={kategori}
                onClick={() => setActiveKategori(kategori)}
                className={
                  "rounded-full border px-4 py-1.5 text-sm font-medium transition-colors " +
                  (activeKategori === kategori
                    ? "border-primary bg-primary text-primary-foreground hover:bg-primary/90"
                    : "border-border bg-card text-foreground hover:border-primary hover:text-primary")
                }
              >
                {kategori}
              </button>
            ))}
            <button
              onClick={() => setActiveKategori("Semua")}
              className="rounded-full border border-border bg-card px-3 py-1.5 text-sm font-medium text-foreground hover:border-primary hover:text-primary"
            >
              dll.
            </button>
          </div>

          <div className="relative w-full sm:max-w-xs">
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              type="text"
              placeholder="Cari Destinasi..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="h-10 rounded-full border-border bg-card pl-9 pr-4 text-sm focus-visible:ring-primary"
            />
          </div>
        </div>

        {/* Results count */}
        <p className="mt-4 text-sm text-muted-foreground">
          Menampilkan {filteredDestinasi.length} destinasi
          {searchQuery.trim() === "" && activeKategori !== "Semua" && ` untuk kategori ${activeKategori}`}
          {searchQuery.trim() !== "" && ` pencarian "${searchQuery}"`}
        </p>
      </section>

      {/* Destinations Grid */}
      <main className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        {filteredDestinasi.length === 0 ? (
          <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card py-16 text-center">
            <div className="mb-4 rounded-full bg-muted p-4">
              <Search className="h-6 w-6 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-semibold text-foreground">Destinasi tidak ditemukan</h3>
            <p className="mt-1 text-sm text-muted-foreground">
              Coba ubah kata kunci atau pilih kategori lain.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {filteredDestinasi.map((destinasi) => (
              <DestinationCard key={destinasi.id} destinasi={destinasi} />
            ))}
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-8">
        <div className="mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <p className="text-sm font-semibold text-foreground">Destinasi Impian</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Jelajahi keindahan Indonesia bersama kami.
          </p>
          <p className="mt-4 text-xs text-muted-foreground">
            © {new Date().getFullYear()} Destinasi Impian. All rights reserved.
          </p>
        </div>
      </footer>
    </div>
  );
}

function DestinationCard({ destinasi }: { destinasi: (typeof destinasiList)[number] }) {
  return (
    <Card className="group overflow-hidden border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={destinasi.gambar}
          alt={destinasi.nama}
          width={400}
          height={300}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="absolute bottom-2 left-2">
          <Badge className="bg-primary text-primary-foreground hover:bg-primary">
            {destinasi.kategori}
          </Badge>
        </div>
      </div>
      <CardContent className="p-4">
        <h3 className="text-lg font-bold text-foreground">{destinasi.nama}</h3>
        <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
          <MapPin className="h-3 w-3" />
          <span>{destinasi.lokasi}</span>
        </div>
        <p className="mt-2 line-clamp-2 text-sm text-muted-foreground">{destinasi.deskripsi}</p>
        <div className="mt-4 flex items-center justify-between">
          <span className="text-sm font-bold text-foreground">{formatRupiah(destinasi.harga)}</span>
          <Button asChild size="sm" className="rounded-full bg-primary text-primary-foreground hover:bg-primary/90">
            <Link to="/destinasi/$slug" params={{ slug: destinasi.slug }}>
              Lihat Detail
            </Link>
          </Button>
        </div>
      </CardContent>
    </Card>
  );
}
