// 4. Class dengan Access Modifier

// Class Hewan
class Hewan {
    constructor(public nama: string, private umur: number) {}

    public info(): string {
        return `${this.nama} berumur ${this.umur} tahun.`;
    }

    public tambahUmur(): void {
        this.umur++;
    }
}

// Class dengan lebih banyak properti
class Produk {
    public id: string;
    public nama: string;
    private harga: number;
    private stok: number;

    constructor(id: string, nama: string, harga: number, stok: number = 0) {
        this.id = id;
        this.nama = nama;
        this.harga = harga;
        this.stok = stok;
    }

    public infoProduk(): string {
        return `${this.nama} (ID: ${this.id}) - Rp${this.harga.toLocaleString()} - Stok: ${this.stok}`;
    }

    public tambahStok(jumlah: number): void {
        this.stok += jumlah;
    }

    public kurangiStok(jumlah: number): boolean {
        if (this.stok >= jumlah) {
            this.stok -= jumlah;
            return true;
        }
        return false;
    }

    public getHarga(): number {
        return this.harga;
    }

    public getStok(): number {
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
