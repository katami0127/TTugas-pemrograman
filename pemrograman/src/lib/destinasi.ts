import baliImg from "../assets/destinasi/bali.jpg";
import rajaAmpatImg from "../assets/destinasi/raja-ampat.jpg";
import bromoImg from "../assets/destinasi/bromo.jpg";
import yogyakartaImg from "../assets/destinasi/yogyakarta.jpg";
import labuanBajoImg from "../assets/destinasi/labuan-bajo.jpg";
import lombokImg from "../assets/destinasi/lombok.jpg";
import danauTobaImg from "../assets/destinasi/danau-toba.jpg";
import tanaTorajaImg from "../assets/destinasi/tana-toraja.jpg";
import wakatobiImg from "../assets/destinasi/wakatobi.jpg";
import derawanImg from "../assets/destinasi/derawan.jpg";
import bunakenImg from "../assets/destinasi/bunaken.jpg";
import jakartaKotaTuaImg from "../assets/destinasi/jakarta-kota-tua.jpg";

export type Category = "Semua" | "Pantai" | "Budaya" | "Laut & Diving" | "Gunung";

export interface Destinasi {
  id: string;
  nama: string;
  slug: string;
  kategori: Category;
  lokasi: string;
  deskripsi: string;
  gambar: string;
  harga: number;
  highlight: string;
}

export const kategoriList: Category[] = [
  "Semua",
  "Pantai",
  "Budaya",
  "Laut & Diving",
  "Gunung",
];

export const destinasiList: Destinasi[] = [
  {
    id: "1",
    nama: "Bali",
    slug: "bali",
    kategori: "Pantai",
    lokasi: "Bali",
    deskripsi: "Bali, Pulau dewa yang mempesona dengan pantai pasir, sawah hijau, dan budaya yang kaya.",
    gambar: baliImg,
    harga: 150000,
    highlight: "Pura Ulun Danu Beratan, sawah hijau, Pantai Pandawa",
  },
  {
    id: "2",
    nama: "Raja Ampat",
    slug: "raja-ampat",
    kategori: "Laut & Diving",
    lokasi: "Papua Barat",
    deskripsi: "Raja Ampat, Surga bawah air kristal, diving terbaik dunia dengan keanekaragaman hayati laut.",
    gambar: rajaAmpatImg,
    harga: 300000,
    highlight: "Pulau karang Piaynemo, air kristal, diving",
  },
  {
    id: "3",
    nama: "Bromo",
    slug: "bromo",
    kategori: "Gunung",
    lokasi: "Jawa Timur",
    deskripsi: "Bromo, Gunung dengan matahari terbit memukau dan pemandangan emas yang legendaris.",
    gambar: bromoImg,
    harga: 120000,
    highlight: "Gunung Bromo matahari terbit, lautan pasir, kawah aktif",
  },
  {
    id: "4",
    nama: "Yogyakarta",
    slug: "yogyakarta",
    kategori: "Budaya",
    lokasi: "DI Yogyakarta",
    deskripsi: "Yogyakarta, Kota budaya yang hangat dengan Candi Borobudur megah dan keraton klasik.",
    gambar: yogyakartaImg,
    harga: 100000,
    highlight: "Candi Borobudur megah, relief, keraton",
  },
  {
    id: "5",
    nama: "Labuan Bajo",
    slug: "labuan-bajo",
    kategori: "Laut & Diving",
    lokasi: "Nusa Tenggara Timur",
    deskripsi: "Labuan Bajo, surga wisata dengan matahari terbenam indah dan pintu gerbang Komodo yang menakjubkan.",
    gambar: labuanBajoImg,
    harga: 150000,
    highlight: "Pulau Padar, snorkeling, komodo",
  },
  {
    id: "6",
    nama: "Lombok",
    slug: "lombok",
    kategori: "Pantai",
    lokasi: "Nusa Tenggara Barat",
    deskripsi: "Lombok, gili eksotis dengan pantai tenang dan Gunung Rinjani yang megah menanti petualang.",
    gambar: lombokImg,
    harga: 160000,
    highlight: "Gili Trawangan, Pantai Pink, Rinjani",
  },
  {
    id: "7",
    nama: "Danau Toba",
    slug: "danau-toba",
    kategori: "Budaya",
    lokasi: "Sumatera Utara",
    deskripsi: "Danau Toba, danau vulkanik terbesar dengan pulau Samosir, pemandangan matahari terbit, dan budaya Batak.",
    gambar: danauTobaImg,
    harga: 120000,
    highlight: "Danau vulkanik, Pulau Samosir, budaya Batak",
  },
  {
    id: "8",
    nama: "Tana Toraja",
    slug: "tana-toraja",
    kategori: "Budaya",
    lokasi: "Sulawesi Selatan",
    deskripsi: "Tana Toraja, pusat budaya Sulawesi dengan rumah adat tongkonan, pemakaman unik, dan sawah terasering.",
    gambar: tanaTorajaImg,
    harga: 190000,
    highlight: "Rumah tongkonan, pemakaman batu, sawah terasering",
  },
  {
    id: "9",
    nama: "Wakatobi",
    slug: "wakatobi",
    kategori: "Laut & Diving",
    lokasi: "Sulawesi Tenggara",
    deskripsi: "Wakatobi, surga bawah laut dengan terumbu karang warna-warni dan resort tepi pantai yang eksklusif.",
    gambar: wakatobiImg,
    harga: 130000,
    highlight: "Taman nasional laut, diving, resort tepi air",
  },
  {
    id: "10",
    nama: "Derawan",
    slug: "derawan",
    kategori: "Laut & Diving",
    lokasi: "Kalimantan Timur",
    deskripsi: "Derawan, kepulauan dengan rumah apung, pantai pasir putih, dan spot snorkeling bersama penyu.",
    gambar: derawanImg,
    harga: 120000,
    highlight: "Pulau Derawan, snorkeling, penyu",
  },
  {
    id: "11",
    nama: "Bunaken",
    slug: "bunaken",
    kategori: "Laut & Diving",
    lokasi: "Sulawesi Utara",
    deskripsi: "Bunaken, taman nasional laut dengan dinding karang luar biasa dan keanekaragaman hayati bawah laut.",
    gambar: bunakenImg,
    harga: 180000,
    highlight: "Taman nasional laut, diving, terumbu karang",
  },
  {
    id: "12",
    nama: "Jakarta Kota Tua",
    slug: "jakarta-kota-tua",
    kategori: "Budaya",
    lokasi: "DKI Jakarta",
    deskripsi: "Jakarta Kota Tua, jejak sejarah dengan bangunan kolonial, museum Fatahillah, dan kereta api tua.",
    gambar: jakartaKotaTuaImg,
    harga: 50000,
    highlight: "Museum Fatahillah, bangunan kolonial, sejarah",
  },
];

export function formatRupiah(n: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(n);
}
