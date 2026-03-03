// Tugas 2: Menggunakan Interface
// Interface Buku dengan properti: judul, pengarang, tahunTerbit, tersedia

interface Buku {
    judul: string;
    pengarang: string;
    tahunTerbit: number;
    tersedia: boolean;
}

const buku: Buku = {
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
