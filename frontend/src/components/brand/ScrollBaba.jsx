// Barra de "baba sagrada" fija arriba que se llena al ritmo del scroll de la página, con
// una gota brillante en la punta. Solo se muestra donde hay animation-timeline y sin
// "reducir movimiento" (ver .scroll-baba en index.css).
export default function ScrollBaba() {
  return (
    <div className="scroll-baba pointer-events-none fixed inset-x-0 top-0 z-50 h-1" aria-hidden="true">
      <span className="scroll-baba-fill" />
    </div>
  )
}
