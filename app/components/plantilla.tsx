// Plantilla de diapositivas de la Facultad de Ciencias (UNI), igual a la de la presentación
// en Typst (presentacion/plantilla-uni.typ): diapositiva de 13.333 × 7.5 pulgadas, franja
// granate al pie, escudo arriba a la izquierda y título arriba a la derecha.
import {
  type CSSProperties,
  type FC,
  type ReactNode,
  useEffect,
  useLayoutEffect,
  useRef,
  useState
} from 'react'

import { pt, pulg, useMarcas } from '~/utils'

// useLayoutEffect no corre en el servidor; allí basta con useEffect.
const useEfectoDeDiseno = typeof window === 'undefined' ? useEffect : useLayoutEffect

type ConHijos = { children?: ReactNode }

// ---------------------------------------------------------------- piezas fijas

const Escudo: FC<{ className: string }> = ({ className }) => (
  <img
    className={className}
    src='/uni_logo.png'
    alt='Escudo de la Universidad Nacional de Ingeniería'
  />
)

const Franja: FC<{ numero?: number }> = ({ numero }) => (
  <div className='franja'>{numero ? <span>{numero}</span> : null}</div>
)

// Título de la diapositiva: 40 pt como en la plantilla, y menor si no cabe en una línea.
const tamanosTitulo = [40, 36, 32, 28]

const TituloAjustado: FC<ConHijos> = ({ children }) => {
  const ref = useRef<HTMLHeadingElement>(null)
  const [i, setI] = useState(0)

  useEfectoDeDiseno(() => {
    const titulo = ref.current

    if (!titulo || i >= tamanosTitulo.length - 1) return
    if (titulo.scrollWidth > titulo.clientWidth + 1) setI(i + 1)
  }, [i])

  return (
    <h2 ref={ref} className='titulo' style={{ fontSize: pt(tamanosTitulo[i]) }}>
      {children}
    </h2>
  )
}

// ---------------------------------------------------------------- diapositivas

type DiapositivaProps = ConHijos & {
  titulo: ReactNode
  numero: number
  tam?: number
}

const Diapositiva: FC<DiapositivaProps> = ({ titulo, numero, tam = 20, children }) => (
  <section className='diapositiva' aria-label={`Diapositiva ${numero}`}>
    <div className='lienzo'>
      <Escudo className='escudo' />
      <div className='cabecera'>
        <TituloAjustado>{titulo}</TituloAjustado>
      </div>
      <div className='cuerpo' style={{ fontSize: pt(tam) }}>
        {children}
      </div>
      <Franja numero={numero} />
    </div>
  </section>
)

// Diapositiva de cierre o de separación: solo un texto grande centrado.
const DiapositivaCentrada: FC<ConHijos & { numero: number }> = ({ numero, children }) => (
  <section className='diapositiva' aria-label={`Diapositiva ${numero}`}>
    <div className='lienzo'>
      <Escudo className='escudo' />
      <div className='cuerpo-centrado'>{children}</div>
      <Franja />
    </div>
  </section>
)

type PortadaProps = {
  titulo: string
  autor: string
  asesor: string
  gradoAsesor: string
  fecha: string
}

const Portada: FC<PortadaProps> = ({ titulo, autor, asesor, gradoAsesor, fecha }) => (
  <section className='diapositiva' aria-label='Portada'>
    <div className='lienzo portada'>
      <Escudo className='escudo-portada' />
      <div className='portada-universidad'>
        <h1>UNIVERSIDAD NACIONAL DE INGENIERÍA</h1>
      </div>
      <div className='portada-facultad'>FACULTAD DE CIENCIAS</div>
      <p className='portada-titulo'>“{titulo.toUpperCase()}”</p>
      <div className='portada-personas'>
        <p>
          ELABORADO POR: <br />
          {autor}
        </p>
        <p>
          ASESOR: <br />
          {asesor} <br />
          <span className='portada-grado'>{gradoAsesor}</span>
        </p>
      </div>
      <p className='portada-fecha'>{fecha}</p>
      <Franja />
    </div>
  </section>
)

// ---------------------------------------------------------------- composición

// Columnas como las de los `grid` de Typst: `columnas` es la plantilla de CSS Grid.
const Columnas: FC<ConHijos & { columnas: string; separacion?: number; style?: CSSProperties }> = ({
  columnas,
  separacion = 0.4,
  style,
  children
}) => (
  <div
    className='columnas'
    style={{ gridTemplateColumns: columnas, columnGap: pulg(separacion), ...style }}
  >
    {children}
  </div>
)

const Bloque: FC<ConHijos & { tam?: number; style?: CSSProperties }> = ({ tam, style, children }) => (
  <div className='bloque' style={{ fontSize: tam ? pt(tam) : undefined, ...style }}>
    {children}
  </div>
)

// Espacio vertical en pulgadas, como `#v(...)` en Typst.
const Espacio: FC<{ alto: number }> = ({ alto }) => (
  <div aria-hidden style={{ height: pulg(alto), flex: 'none' }} />
)

// ---------------------------------------------------------------- componentes

const Suave: FC<ConHijos & { tam?: number; style?: CSSProperties }> = ({ tam = 13, style, children }) => (
  <p className='suave' style={{ fontSize: pt(tam), ...style }}>
    {children}
  </p>
)

const Nota: FC<ConHijos> = ({ children }) => <p className='nota'>{children}</p>

const Tarjeta: FC<ConHijos & { titulo?: ReactNode }> = ({ titulo, children }) => (
  <div className='tarjeta'>
    {titulo ? <p className='tarjeta-titulo'>{titulo}</p> : null}
    {children}
  </div>
)

const Cifra: FC<{ valor: ReactNode; etiqueta: ReactNode; tam?: number }> = ({
  valor,
  etiqueta,
  tam = 40
}) => (
  <div className='cifra'>
    <p className='cifra-valor' style={{ fontSize: pt(tam) }}>
      {valor}
    </p>
    <p className='cifra-etiqueta'>{etiqueta}</p>
  </div>
)

type Alineacion = 'left' | 'center' | 'right'

type TablaProps = {
  cabecera: ReactNode[]
  filas: ReactNode[][]
  alinear: Alineacion[]
  // 'auto' se ajusta al contenido, 'fr' ocupa el ancho sobrante y cualquier otro valor es
  // un ancho fijo. Con alguna columna 'fr', la tabla ocupa todo el ancho.
  columnas?: string[]
  resaltar?: number[]
}

const Tabla: FC<TablaProps> = ({ cabecera, filas, alinear, columnas, resaltar = [] }) => {
  const completa = columnas?.includes('fr') ?? false

  return (
    <table className='tabla' style={{ width: completa ? '100%' : undefined }}>
      {columnas ? (
        <colgroup>
          {columnas.map((c, i) => (
            <col key={i} style={{ width: c === 'auto' ? (completa ? '1%' : undefined) : c === 'fr' ? undefined : c }} />
          ))}
        </colgroup>
      ) : null}
      <thead>
        <tr>
          {cabecera.map((c, i) => (
            <th key={i} style={{ textAlign: alinear[i] }}>
              {c}
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {filas.map((fila, j) => (
          <tr key={j} className={resaltar.includes(j) ? 'resaltada' : undefined}>
            {fila.map((c, i) => (
              <td
                key={i}
                style={{
                  textAlign: alinear[i],
                  whiteSpace: completa && columnas?.[i] === 'auto' ? 'nowrap' : undefined
                }}
              >
                {c}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  )
}

// Muestra de color con su nombre, para leyendas.
const Muestra: FC<ConHijos & { color: string }> = ({ color, children }) => (
  <span className='muestra'>
    <span className='muestra-color' style={{ background: color }} />
    {children}
  </span>
)

// ---------------------------------------------------------------- valores esperados

// Igual que en la tesis: las cifras de la campaña comparativa son valores esperados hasta
// que la campaña se mida. Sin marcas salen como texto normal; con «?marcas=si», en azul.
const Esperado: FC<ConHijos & { bloque?: boolean }> = ({ bloque = false, children }) => {
  const marcas = useMarcas()
  const clase = marcas ? 'esperado' : undefined

  return bloque ? <div className={clase}>{children}</div> : <span className={clase}>{children}</span>
}

const GraficoEsperado: FC<ConHijos> = ({ children }) => {
  const marcas = useMarcas()

  if (!marcas) return <>{children}</>

  return (
    <div className='grafico-esperado'>
      <span className='grafico-esperado-etiqueta'>valores esperados</span>
      {children}
    </div>
  )
}

export {
  Bloque,
  Cifra,
  Columnas,
  Diapositiva,
  DiapositivaCentrada,
  Espacio,
  Esperado,
  GraficoEsperado,
  Muestra,
  Nota,
  Portada,
  Suave,
  Tabla,
  Tarjeta
}
