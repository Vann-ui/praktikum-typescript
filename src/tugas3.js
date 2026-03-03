"use strict";
// Tugas 3: Class Sederhana
// Class Lingkaran dengan properti jariJari
// Method hitungLuas() mengembalikan luas lingkaran (π * r²)
Object.defineProperty(exports, "__esModule", { value: true });
class Lingkaran {
    jariJari;
    constructor(jariJari) {
        this.jariJari = jariJari;
    }
    hitungLuas() {
        return Math.PI * this.jariJari * this.jariJari;
    }
}
const lingkaran1 = new Lingkaran(7);
const luas = lingkaran1.hitungLuas();
console.log("=== Class Lingkaran ===");
console.log(`Jari-jari: ${lingkaran1.jariJari}`);
console.log(`Luas: ${luas.toFixed(2)}`);
const lingkaran2 = new Lingkaran(10);
console.log(`\nJari-jari: ${lingkaran2.jariJari}`);
console.log(`Luas: ${lingkaran2.hitungLuas().toFixed(2)}`);
//# sourceMappingURL=tugas3.js.map