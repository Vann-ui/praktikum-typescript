"use strict";
// Tugas 2: Menggunakan Interface
// Interface Buku dengan properti: judul, pengarang, tahunTerbit, tersedia
Object.defineProperty(exports, "__esModule", { value: true });
const buku = {
    judul: "Laskar Pelangi",
    pengarang: "Andrea Hirata",
    tahunTerbit: 2005,
    tersedia: true
};
console.log("=== Data Buku ===");
console.log(`Judul: ${buku.judul}`);
console.log(`Pengarang: ${buku.pengarang}`);
console.log(`Tahun Terbit: ${buku.tahunTerbit}`);
console.log(`Tersedia: ${buku.tersedia ? "Ya" : "Tidak"}`);
//# sourceMappingURL=tugas2.js.map