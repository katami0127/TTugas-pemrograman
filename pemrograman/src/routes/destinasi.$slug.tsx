import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { MapPin, ChevronLeft, Calendar, Users, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { destinasiList, formatRupiah } from "@/lib/destinasi";

export const Route = createFileRoute("/destinasi/$slug")({
  head: ({ params }) => {
    const destinasi = destinasiList.find((d) => d.slug === params.slug);
    return {
      meta: [
        { title: destinasi ? `${destinasi.nama} | Destinasi Impian` : "Destinasi | Destinasi Impian" },
        { name: "description", content: destinasi?.deskripsi || "Detail destinasi wisata Indonesia" },
        { property: "og:title", content: destinasi ? `${destinasi.nama} | Destinasi Impian` : "Destinasi | Destinasi Impian" },
        { property: "og:description", content: destinasi?.deskripsi || "" },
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
      <p className="mt-2 text-sm text-muted-foreground">Destinasi yang kamu cari tidak tersedia.</p>
      <Button asChild className="mt-6 rounded-full">
        <Link to="/">Kembali ke Beranda</Link>
      </Button>
    </div>
  ),
  component: DestinasiDetail,
});

function DestinasiDetail() {
  const { destinasi } = Route.useLoaderData();
  const related = destinasiList
    .filter((d) => d.kategori === destinasi.kategori && d.id !== destinasi.id)
    .slice(0, 4);

  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="sticky top-0 z-50 w-full border-b border-border/60 bg-background/95 backdrop-blur-sm">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link to="/" className="flex items-center gap-2 text-lg font-bold text-foreground">
            <span className="text-primary">✦</span>
            Destinasi Impian
          </Link>
          <Button asChild size="sm" variant="outline" className="rounded-full">
            <Link to="/">
              <ChevronLeft className="h-4 w-4" />
              Kembali
            </Link>
          </Button>
        </div>
      </header>

      {/* Hero Detail */}
      <section className="relative h-[40vh] min-h-[320px] w-full overflow-hidden sm:h-[50vh]">
        <img
          src={destinasi.gambar}
          alt={destinasi.nama}
          width={1200}
          height={600}
          className="h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent" />
        <div className="absolute bottom-0 left-0 right-0 mx-auto max-w-7xl px-4 pb-8 sm:px-6 lg:px-8">
          <Badge className="mb-3 bg-primary text-primary-foreground">{destinasi.kategori}</Badge>
          <h1 className="text-3xl font-extrabold text-foreground sm:text-4xl md:text-5xl">
            {destinasi.nama}
          </h1>
          <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{destinasi.lokasi}</span>
          </div>
        </div>
      </section>

      {/* Content */}
      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          {/* Main Info */}
          <div className="lg:col-span-2">
            <Card className="border-border bg-card">
              <CardContent className="p-6 sm:p-8">
                <h2 className="text-xl font-bold text-foreground">Tentang Destinasi</h2>
                <p className="mt-3 text-base leading-relaxed text-muted-foreground">
                  {destinasi.deskripsi}
                </p>
                <p className="mt-4 text-base leading-relaxed text-muted-foreground">
                  {destinasi.nama} menawarkan pengalaman wisata yang tak terlupakan.
                  Nikmati {destinasi.highlight.toLowerCase()} dan berbagai aktivitas seru
                  yang sesuai untuk liburan keluarga, pasangan, maupun solo traveler.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="flex items-center gap-3 rounded-xl bg-muted p-4">
                    <Calendar className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Durasi</p>
                      <p className="text-sm font-semibold text-foreground">1-3 Hari</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl bg-muted p-4">
                    <Users className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Grup</p>
                      <p className="text-sm font-semibold text-foreground">2-10 Orang</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl bg-muted p-4">
                    <Star className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-xs text-muted-foreground">Rating</p>
                      <p className="text-sm font-semibold text-foreground">4.9 / 5.0</p>
                    </div>
                  </div>
                </div>

                <div className="mt-6">
                  <h3 className="text-lg font-semibold text-foreground">Highlight</h3>
                  <div className="mt-2 flex flex-wrap gap-2">
                    {destinasi.highlight.split(",").map((item: string) => (
                      <Badge
                        key={item.trim()}
                        variant="secondary"
                        className="bg-secondary text-secondary-foreground"
                      >
                        {item.trim()}
                      </Badge>
                    ))}
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Booking Card */}
          <div>
            <Card className="border-border bg-card sticky top-24">
              <CardContent className="p-6">
                <p className="text-sm text-muted-foreground">Mulai dari</p>
                <p className="text-2xl font-extrabold text-foreground">{formatRupiah(destinasi.harga)}</p>
                <p className="text-xs text-muted-foreground">/orang</p>
                <Button
                  asChild
                  className="mt-4 w-full rounded-full bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  <Link to="/pembayaran/$slug" params={{ slug: destinasi.slug }}>
                    Pesan Sekarang
                  </Link>
                </Button>
                <p className="mt-3 text-center text-xs text-muted-foreground">
                  Harga sudah termasuk tiket masuk & pemandu lokal.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-12">
            <h2 className="text-xl font-bold text-foreground">Destinasi Serupa</h2>
            <div className="mt-4 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {related.map((d) => (
                <Card
                  key={d.id}
                  className="overflow-hidden border-border bg-card shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="relative aspect-[4/3] overflow-hidden">
                    <img
                      src={d.gambar}
                      alt={d.nama}
                      width={400}
                      height={300}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <CardContent className="p-4">
                    <h3 className="font-bold text-foreground">{d.nama}</h3>
                    <p className="mt-1 text-sm font-semibold text-foreground">
                      {formatRupiah(d.harga)}
                    </p>
                    <Button
                      asChild
                      size="sm"
                      variant="outline"
                      className="mt-3 w-full rounded-full border-primary text-primary hover:bg-primary hover:text-primary-foreground"
                    >
                      <Link to="/destinasi/$slug" params={{ slug: d.slug }}>
                        Lihat Detail
                      </Link>
                    </Button>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="mt-12 border-t border-border bg-card py-8">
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
