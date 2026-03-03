// 1. Tipe Data Dasar TypeScript

// string
let nama: string = "Andi";
let jurusan: string = "Sistem Informasi";

// number
let umur: number = 20;
let tinggi: number = 170.5;

// boolean
let isMahasiswa: boolean = true;
let isLulus: boolean = false;

// any (hindari sebisa mungkin)
let random: any = "bisa string";
random = 123; // bisa diubah ke tipe lain
random = true;

// void (untuk fungsi yang tidak mengembalikan nilai)
function logMessage(msg: string): void {
    console.log(msg);
}

// Contoh penggunaan
console.log("=== Tipe Data Dasar ===");
console.log(`Nama: ${nama}`);
console.log(`Umur: ${umur}`);
console.log(`Tinggi: ${tinggi}`);
console.log(`Mahasiswa: ${isMahasiswa}`);
console.log(`Lulus: ${isLulus}`);
console.log(`Random: ${random}`);

logMessage("Ini adalah pesan void function");
