"use strict";
// Tugas 4: Function Overloading (Optional)
// Fungsi sapaan yang dapat menerima parameter string atau number
Object.defineProperty(exports, "__esModule", { value: true });
// Function implementation
function sapaan(param) {
    if (typeof param === "string") {
        return `Halo, ${param}`;
    }
    else {
        return `Umur: ${param} tahun`;
    }
}
// Contoh penggunaan
console.log("=== Function Overloading ===");
console.log(sapaan("Andi"));
console.log(sapaan(25));
console.log(sapaan("Siti"));
console.log(sapaan(30));
//# sourceMappingURL=tugas4.js.map