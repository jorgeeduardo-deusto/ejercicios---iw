let animales = ["Perro", "Gato", "Elefante", "Tigre"];
let colores = ["Rojo", "Verde", "Azul"];

console.log("Segundo animal:", animales[1]); 
console.log("Segundo color:", colores[1]);

console.log("Total animales:", animales.length);
console.log("Total colores:", colores.length);

animales.push("León");
console.log("Animales tras push:", animales);

colores.unshift("Amarillo");
console.log("Colores tras unshift:", colores);

console.log("Listado de animales:");
for (let i = 0; i < animales.length; i++) {
    console.log("Animal " + i + ": " + animales[i]);
}