"use strict";
// 3. Interface
Object.defineProperty(exports, "__esModule", { value: true });
// Fungsi yang menggunakan interface
function cetakMahasiswa(mhs) {
    console.log(`${mhs.nama} - ${mhs.umur} - ${mhs.jurusan}`);
}
function cetakBuku(buku) {
    const status = buku.tersedia !== undefined ? (buku.tersedia ? "Tersedia" : "Dipinjam") : "Tidak diketahui";
    console.log(`"${buku.judul}" oleh ${buku.pengarang} (${buku.tahunTerbit}) - ${status}`);
}
// Contoh penggunaan
console.log("=== Interface ===");
const data = {
    nama: "Siti",
    umur: 21,
    jurusan: "Sistem Informasi"
};
cetakMahasiswa(data);
const buku1 = {
    judul: "Laskar Pelangi",
    pengarang: "Andrea Hirata",
    tahunTerbit: 2005,
    tersedia: true
};
const buku2 = {
    judul: "Bumi Manusia",
    pengarang: "Pramoedya Ananta Toer",
    tahunTerbit: 1980
};
cetakBuku(buku1);
cetakBuku(buku2);
//# sourceMappingURL=interface.js.map