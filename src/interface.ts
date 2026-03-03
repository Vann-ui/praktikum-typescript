// 3. Interface

// Interface untuk Mahasiswa
interface Mahasiswa {
    nama: string;
    umur: number;
    jurusan: string;
}

// Interface dengan properti optional
interface Buku {
    judul: string;
    pengarang: string;
    tahunTerbit: number;
    tersedia?: boolean;
}

// Interface dengan method
interface Hewan {
    nama: string;
    umur: number;
    info(): string;
}

// Fungsi yang menggunakan interface
function cetakMahasiswa(mhs: Mahasiswa): void {
    console.log(`${mhs.nama} - ${mhs.umur} - ${mhs.jurusan}`);
}

function cetakBuku(buku: Buku): void {
    const status = buku.tersedia !== undefined ? (buku.tersedia ? "Tersedia" : "Dipinjam") : "Tidak diketahui";
    console.log(`"${buku.judul}" oleh ${buku.pengarang} (${buku.tahunTerbit}) - ${status}`);
}

// Contoh penggunaan
console.log("=== Interface ===");

const data: Mahasiswa = {
    nama: "Siti",
    umur: 21,
    jurusan: "Sistem Informasi"
};

cetakMahasiswa(data);

const buku1: Buku = {
    judul: "Laskar Pelangi",
    pengarang: "Andrea Hirata",
    tahunTerbit: 2005,
    tersedia: true
};

const buku2: Buku = {
    judul: "Bumi Manusia",
    pengarang: "Pramoedya Ananta Toer",
    tahunTerbit: 1980
};

cetakBuku(buku1);
cetakBuku(buku2);
