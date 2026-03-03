"use strict";
// 1. Tipe Data Dasar TypeScript
Object.defineProperty(exports, "__esModule", { value: true });
// string
let nama = "Andi";
let jurusan = "Sistem Informasi";
// number
let umur = 20;
let tinggi = 170.5;
// boolean
let isMahasiswa = true;
let isLulus = false;
// any (hindari sebisa mungkin)
let random = "bisa string";
random = 123; // bisa diubah ke tipe lain
random = true;
// void (untuk fungsi yang tidak mengembalikan nilai)
function logMessage(msg) {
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
//# sourceMappingURL=tipe-data.js.map