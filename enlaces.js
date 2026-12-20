// ===== Enlaces a los productos: SE COMPLETAN AQUÍ, en un solo lugar, para todo el sitio =====
// Si un enlace está vacío, el botón se quita; si un bloque queda sin botones, se oculta.
const ENLACES = {
  muestra: "https://farosereno.gumroad.com/l/sopas-gratis",               // Gumroad: muestra gratis de 3 sopas
  pack: "https://farosereno.gumroad.com/l/sopas-letra-grande",            // Gumroad: pack de 50 sopas imprimibles
  packSudoku: "https://farosereno.gumroad.com/l/sudokus-letra-grande",    // Gumroad: pack de sudokus imprimibles
  libro: "https://www.amazon.com/dp/B0HWZNWKND",         // Amazon: Sopas de Letras Letra Grande
  libroSudoku: "",   // Amazon: Sudoku Letra Grande
  libroNinos: ""     // Amazon: Sopa de letras para niños
};
document.querySelectorAll("[data-enlace]").forEach(a => {
  const url = ENLACES[a.dataset.enlace];
  if (url) { a.href = url; a.rel = "noopener"; } else a.remove();
});
document.querySelectorAll("[data-cta]").forEach(b => {
  if (b.querySelector("[data-enlace]")) b.hidden = false;
});
