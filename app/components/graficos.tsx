// Diagramas y gráficos de la presentación, iguales a los de presentacion/graficos.typ.
// Especificaciones: barras con extremo redondeado sobre la línea base, 2 pt de separación
// entre marcas, rejilla fina y recesiva, línea de referencia discontinua con su nombre y valor,
// texto en tinta (nunca en el color de la serie), leyenda cuando hay dos series y, solo en
// la versión web, una etiqueta flotante al pasar el puntero sobre cada marca.
import { type FC, type MouseEvent, type ReactNode, useRef, useState } from 'react'

import { fijo, pt, pulg } from '~/utils'

export const color2023 = '#c77b16'
export const color2026 = '#a8325e'

// ---------------------------------------------------------------- etiqueta flotante

const useEtiquetaFlotante = () => {
  const ref = useRef<HTMLDivElement>(null)
  const [estado, setEstado] = useState<{ x: number; y: number; texto: string } | null>(null)

  const mostrar = (texto: string) => (e: MouseEvent) => {
    const caja = ref.current?.getBoundingClientRect()

    if (caja) setEstado({ x: e.clientX - caja.left, y: e.clientY - caja.top, texto })
  }
  const ocultar = () => setEstado(null)
  const etiqueta = estado ? (
    <div className='etiqueta-flotante' style={{ left: estado.x, top: estado.y }}>
      {estado.texto}
    </div>
  ) : null

  return { ref, mostrar, ocultar, etiqueta }
}

// ---------------------------------------------------------------- arquitectura

type Nodo = [rol: string, nombre: string, tipo: 'propio' | 'terceros']

export type NodosArquitectura = {
  dispositivo: Nodo
  intermediario: Nodo
  servidor: Nodo
  mensajeria: Nodo
  destino: Nodo
  reconocimiento: Nodo
  almacenamiento: Nodo
}

const CajaNodo: FC<{ nodo: Nodo }> = ({ nodo: [rol, nombre, tipo] }) => (
  <div className={`nodo nodo-${tipo}`}>
    <span className='nodo-rol'>{rol}</span>
    <span className='nodo-nombre'>{nombre}</span>
  </div>
)

const Flecha: FC<{ children: ReactNode }> = ({ children }) => (
  <span className='flecha' aria-hidden>
    {children}
  </span>
)

const Arquitectura: FC<{ nodos: NodosArquitectura }> = ({ nodos }) => (
  <div className='arquitectura'>
    <CajaNodo nodo={nodos.dispositivo} />
    <Flecha>→</Flecha>
    <CajaNodo nodo={nodos.intermediario} />
    <Flecha>→</Flecha>
    <CajaNodo nodo={nodos.servidor} />
    <Flecha>→</Flecha>
    <CajaNodo nodo={nodos.mensajeria} />
    <Flecha>→</Flecha>
    <CajaNodo nodo={nodos.destino} />
    <div className='arquitectura-vertical'>
      <Flecha>↕</Flecha>
    </div>
    <div className='arquitectura-abajo'>
      <CajaNodo nodo={nodos.reconocimiento} />
      <CajaNodo nodo={nodos.almacenamiento} />
    </div>
  </div>
)

const LeyendaArquitectura = () => (
  <p className='leyenda-arquitectura'>
    <span>
      <span className='leyenda-caja nodo-terceros' /> Servicio de terceros
    </span>
    <span>
      <span className='leyenda-caja nodo-propio' /> Propio o autoalojado
    </span>
  </p>
)

// ---------------------------------------------------------------- histograma de la parte C

type FilaHistograma = { version: 2023 | 2026; desde: number; hasta: number; eventos: number }

// Rectángulo con el extremo superior redondeado y la base recta.
const barraVertical = (x: number, y: number, w: number, h: number, r: number) => {
  const rr = Math.min(r, w / 2, h)

  return `M${x},${y + h} V${y + rr} Q${x},${y} ${x + rr},${y} H${x + w - rr} Q${x + w},${y} ${x + w},${y + rr} V${y + h} Z`
}

// Medidas en puntos tipográficos, las mismas del histograma en Typst.
const HistogramaRecorrido: FC<{
  filas: FilaHistograma[]
  ancho?: number
  alto?: number
  xmin?: number
  xmax?: number
  limite?: number
}> = ({ filas, ancho = 6.6, alto = 2.85, xmin = 4, xmax = 11.5, limite = 10 }) => {
  const { ref, mostrar, ocultar, etiqueta } = useEtiquetaFlotante()
  const izq = 0.45 * 72
  const w = ancho * 72
  const h = alto * 72
  const k = w / (xmax - xmin)
  const ymax = Math.max(...filas.map(f => f.eventos))
  const ytope = Math.ceil(ymax / 5) * 5
  const hk = h / ytope
  const x = (v: number) => izq + (v - xmin) * k
  const arriba = 26
  const total = { w: izq + w + 6, h: h + 0.62 * 72 + arriba }
  const marcasY = Array.from({ length: ytope / 5 + 1 }, (_, i) => i * 5)
  const marcasX = Array.from(
    { length: Math.floor(xmax) - Math.ceil(xmin) + 1 },
    (_, i) => Math.ceil(xmin) + i
  )

  return (
    <div ref={ref} className='grafico' style={{ width: pt(total.w) }}>
      <svg
        viewBox={`0 ${-arriba} ${total.w} ${total.h}`}
        role='img'
        aria-label='Histograma del recorrido en la parte C, por versión'
      >
        {marcasY.map(y => (
          <g key={y}>
            <line x1={izq} x2={izq + w} y1={h - y * hk} y2={h - y * hk} className='rejilla' />
            <text x={izq - 6} y={h - y * hk + 4} textAnchor='end' className='eje'>
              {y}
            </text>
          </g>
        ))}
        {filas
          .filter(f => f.eventos > 0)
          .map(f => (
            <path
              key={`${f.version}-${f.desde}`}
              d={barraVertical(x(f.desde) + 1, h - f.eventos * hk, (f.hasta - f.desde) * k - 2, f.eventos * hk, 3)}
              fill={f.version === 2023 ? color2023 : color2026}
            />
          ))}
        {marcasX.map(v => (
          <text key={v} x={x(v)} y={h + 14} textAnchor='middle' className='eje'>
            {v}
          </text>
        ))}
        <text x={izq + w / 2} y={h + 30} textAnchor='middle' className='eje'>
          Recorrido desde la pulsación hasta la llegada del resultado (s)
        </text>
        <line x1={x(limite)} x2={x(limite)} y1={-4} y2={h} className='referencia' />
        <text x={x(limite) + 5} y={3} className='eje'>
          Límite: 10 s
        </text>
        <text x={-2} y={-0.32 * 72 + 8} className='eje'>
          Eventos
        </text>
        {/* zonas sensibles: toda la altura de cada intervalo, más grandes que la barra */}
        {filas.map(f => (
          <rect
            key={`zona-${f.version}-${f.desde}`}
            x={x(f.desde)}
            y={0}
            width={(f.hasta - f.desde) * k}
            height={h}
            fill='transparent'
            onMouseMove={mostrar(
              `Versión de ${f.version} · ${fijo(f.desde, 2)} a ${fijo(f.hasta, 2)} s: ${f.eventos} ${f.eventos === 1 ? 'evento' : 'eventos'}`
            )}
            onMouseLeave={ocultar}
          />
        ))}
      </svg>
      {etiqueta}
    </div>
  )
}

// ---------------------------------------------------------------- barras horizontales

type Barra = { valor: number; color: string; ancho: number; texto: string; flotante: string }

// Barra horizontal con el extremo derecho redondeado y su valor a continuación.
const BarraHorizontal: FC<
  Barra & { grosor: number; tamTexto: number; mostrar: (t: string) => (e: MouseEvent) => void; ocultar: () => void }
> = ({ color, ancho, texto, flotante, grosor, tamTexto, mostrar, ocultar }) => (
  <div className='barra' onMouseMove={mostrar(flotante)} onMouseLeave={ocultar}>
    <span
      className='barra-relleno'
      style={{ width: `max(${pulg(ancho)}, ${pt(1.5)})`, height: pulg(grosor), background: color }}
    />
    <span style={{ fontSize: pt(tamTexto) }}>{texto}</span>
  </div>
)

// filas: (nombre, valor 2023, valor 2026), en segundos.
const BarrasTramos: FC<{
  filas: { nombre: string; 2023: number; 2026: number }[]
  ancho?: number
  grosor?: number
}> = ({ filas, ancho = 4.6, grosor = 0.15 }) => {
  const { ref, mostrar, ocultar, etiqueta } = useEtiquetaFlotante()
  const vmax = Math.max(...filas.flatMap(f => [f[2023], f[2026]]))
  const k = (ancho - 0.75) / vmax

  return (
    <div ref={ref} className='grafico'>
      <div className='barras' style={{ gridTemplateColumns: `auto ${pulg(ancho)}`, rowGap: pt(9) }}>
        {filas.map(f => (
          <div key={f.nombre} className='barras-fila'>
            <span className='barras-nombre'>{f.nombre}</span>
            <div className='barras-pila'>
              {([2023, 2026] as const).map(v => (
                <BarraHorizontal
                  key={v}
                  valor={f[v]}
                  color={v === 2023 ? color2023 : color2026}
                  ancho={f[v] * k}
                  texto={fijo(f[v], 2)}
                  flotante={`${f.nombre} · ${v}: ${fijo(f[v], 3)} s`}
                  grosor={grosor}
                  tamTexto={11}
                  mostrar={mostrar}
                  ocultar={ocultar}
                />
              ))}
            </div>
          </div>
        ))}
      </div>
      {etiqueta}
    </div>
  )
}

// filas: (nombre, valor entre 0 y 1). Se dibujan en porcentaje desde cero.
const BarrasProporcion: FC<{
  filas: [nombre: string, valor: number][]
  ancho?: number
  grosor?: number
  color?: string
}> = ({ filas, ancho = 5.4, grosor = 0.22, color = color2026 }) => {
  const { ref, mostrar, ocultar, etiqueta } = useEtiquetaFlotante()

  return (
    <div ref={ref} className='grafico'>
      <div className='barras' style={{ gridTemplateColumns: `auto ${pulg(ancho + 0.8)}`, rowGap: pt(8) }}>
        {filas.map(([nombre, valor]) => (
          <div key={nombre} className='barras-fila'>
            <span className='barras-nombre'>{nombre}</span>
            <BarraHorizontal
              valor={valor}
              color={color}
              ancho={valor * ancho}
              // Redondeo medio hacia arriba con una décima: 0.5455 se muestra como 54.6 %,
              // como en el guion, y no como 54.5 %, que deja toFixed por el binario.
              texto={`${fijo(Math.round(valor * 1000) / 10, 1)} %`}
              flotante={`${nombre}: ${fijo(valor * 100, 2)} %`}
              grosor={grosor}
              tamTexto={12}
              mostrar={mostrar}
              ocultar={ocultar}
            />
          </div>
        ))}
      </div>
      {etiqueta}
    </div>
  )
}

// filas: (nombre, media). Todas las barras parten del mismo origen, para mostrar que se contienen.
const BarrasAnidadas: FC<{
  filas: [nombre: string, valor: number][]
  ancho?: number
  grosor?: number
  color?: string
}> = ({ filas, ancho = 4.2, grosor = 0.26, color = color2023 }) => {
  const { ref, mostrar, ocultar, etiqueta } = useEtiquetaFlotante()
  const vmax = Math.max(...filas.map(f => f[1]))
  const k = (ancho - 0.8) / vmax

  return (
    <div ref={ref} className='grafico'>
      <div className='barras' style={{ gridTemplateColumns: `auto ${pulg(ancho)}`, rowGap: pt(10) }}>
        {filas.map(([nombre, valor]) => (
          <div key={nombre} className='barras-fila'>
            <span className='barras-nombre'>{nombre}</span>
            <BarraHorizontal
              valor={valor}
              color={color}
              ancho={valor * k}
              texto={`${fijo(valor, 3)} s`}
              flotante={`${nombre}: media de ${fijo(valor, 3)} s desde el mismo instante`}
              grosor={grosor}
              tamTexto={12}
              mostrar={mostrar}
              ocultar={ocultar}
            />
          </div>
        ))}
      </div>
      {etiqueta}
    </div>
  )
}

export {
  Arquitectura,
  BarrasAnidadas,
  BarrasProporcion,
  BarrasTramos,
  HistogramaRecorrido,
  LeyendaArquitectura
}
