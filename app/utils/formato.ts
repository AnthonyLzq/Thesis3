// Medidas de la diapositiva. La plantilla mide 13.333 × 7.5 pulgadas (960 × 540 pt) y todo
// se expresa en esas unidades, relativas al ancho de la diapositiva, para que se vea igual
// en cualquier pantalla.
const pt = (n: number) => `calc(${n} * var(--pt))`

const pulg = (n: number) => `calc(${n} * var(--in))`

// Número con cifras decimales fijas, con punto decimal y signo menos tipográfico.
const fijo = (x: number, d: number) => {
  const s = Math.abs(x).toFixed(d)

  return x < 0 && Number(s) !== 0 ? `−${s}` : s
}

export { fijo, pt, pulg }
