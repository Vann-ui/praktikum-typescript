// Tugas 4: Function Overloading (Optional)
// Fungsi sapaan yang dapat menerima parameter string atau number

// Function overload signatures
function sapaan(nama: string): string;
function sapaan(umur: number): string;

// Function implementation
function sapaan(param: string | number): string {
    if (typeof param === "string") {
        return `Halo, ${param}`;
    } else {
        return `Umur: ${param} tahun`;
    }
}

// Contoh penggunaan
console.log("=== Function Overloading ===");
console.log(sapaan("Andi"));
console.log(sapaan(25));
console.log(sapaan("Siti"));
console.log(sapaan(30));
