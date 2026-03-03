"use strict";
// 2. Fungsi dengan Tipe
Object.defineProperty(exports, "__esModule", { value: true });
// Fungsi dengan parameter dan return type
function tambah(a, b) {
    return a + b;
}
function kurang(a, b) {
    return a - b;
}
function kali(a, b) {
    return a * b;
}
function bagi(a, b) {
    if (b === 0) {
        throw new Error("Tidak bisa membagi dengan nol");
    }
    return a / b;
}
// Fungsi tanpa return (void)
function sapa(nama) {
    console.log(`Halo, ${nama}`);
}
function cetakPesan(pesan) {
    console.log(`[LOG] ${pesan}`);
}
// Fungsi dengan parameter optional
function sapaLengkap(nama, salam) {
    if (salam) {
        return `${salam}, ${nama}`;
    }
    return `Halo, ${nama}`;
}
// Fungsi dengan default parameter
function sapaDefault(nama, salam = "Halo") {
    return `${salam}, ${nama}`;
}
// Contoh penggunaan
console.log("=== Fungsi dengan Tipe ===");
console.log(`Tambah: ${tambah(5, 3)}`);
console.log(`Kurang: ${kurang(10, 4)}`);
console.log(`Kali: ${kali(6, 7)}`);
console.log(`Bagi: ${bagi(20, 4)}`);
sapa("Budi");
sapa("Dewi");
cetakPesan("Aplikasi dimulai");
console.log(sapaLengkap("Eka", "Selamat Pagi"));
console.log(sapaLengkap("Fani"));
console.log(sapaDefault("Gunawan"));
console.log(sapaDefault("Hana", "Good Morning"));
//# sourceMappingURL=fungsi.js.map