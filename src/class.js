"use strict";
// 4. Class dengan Access Modifier
Object.defineProperty(exports, "__esModule", { value: true });
// Class Hewan
class Hewan {
    nama;
    umur;
    constructor(nama, umur) {
        this.nama = nama;
        this.umur = umur;
    }
    info() {
        return `${this.nama} berumur ${this.umur} tahun.`;
    }
    tambahUmur() {
        this.umur++;
    }
}
// Class dengan lebih banyak properti
class Produk {
    id;
    nama;
    harga;
    stok;
    constructor(id, nama, harga, stok = 0) {
        this.id = id;
        this.nama = nama;
        this.harga = harga;
        this.stok = stok;
    }
    infoProduk() {
        return `${this.nama} (ID: ${this.id}) - Rp${this.harga.toLocaleString()} - Stok: ${this.stok}`;
    }
    tambahStok(jumlah) {
        this.stok += jumlah;
    }
    kurangiStok(jumlah) {
        if (this.stok >= jumlah) {
            this.stok -= jumlah;
            return true;
        }
        return false;
    }
    getHarga() {
        return this.harga;
    }
    getStok() {
        return this.stok;
    }
}
// Contoh penggunaan
console.log("=== Class ===");
const kucing = new Hewan("Kitty", 3);
console.log(kucing.info());
// console.log(kucing.umur); // Error: properti 'umur' bersifat private
const anjing = new Hewan("Doggy", 5);
console.log(anjing.info());
const laptop = new Produk("P001", "Laptop Gaming", 15000000, 10);
console.log(laptop.infoProduk());
laptop.tambahStok(5);
console.log(`Stok setelah ditambah: ${laptop.getStok()}`);
laptop.kurangiStok(3);
console.log(`Stok setelah dikurangi: ${laptop.getStok()}`);
//# sourceMappingURL=class.js.map