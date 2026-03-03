// 2. Fungsi dengan Tipe

// Fungsi dengan parameter dan return type
function tambah(a: number, b: number): number {
    return a + b;
}

function kurang(a: number, b: number): number {
    return a - b;
}

function kali(a: number, b: number): number {
    return a * b;
}

function bagi(a: number, b: number): number {
    if (b === 0) {
        throw new Error("Tidak bisa membagi dengan nol");
    }
    return a / b;
}

// Fungsi tanpa return (void)
function sapa(nama: string): void {
    console.log(`Halo, ${nama}`);
}

function cetakPesan(pesan: string): void {
    console.log(`[LOG] ${pesan}`);
}

// Fungsi dengan parameter optional
function sapaLengkap(nama: string, salam?: string): string {
    if (salam) {
        return `${salam}, ${nama}`;
    }
    return `Halo, ${nama}`;
}

// Fungsi dengan default parameter
function sapaDefault(nama: string, salam: string = "Halo"): string {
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
