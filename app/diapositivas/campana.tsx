// Diapositivas 14 a 18: campaña comparativa. Las cifras de la campaña son valores esperados
// hasta que se mida: van en <Esperado> y los gráficos que salen de sus tablas, en
// <GraficoEsperado>. Las de las diapositivas 16 y 17 se leen de las tablas (app/datos.server.ts),
// y las escritas a mano, en las diapositivas 17 y 18, se revisan a mano.
import type { FC } from 'react'

import { BarrasTramos, color2023, color2026, HistogramaRecorrido } from '~/components/graficos'
import {
  Bloque,
  Cifra,
  Columnas,
  Diapositiva,
  Espacio,
  Esperado,
  GraficoEsperado,
  Muestra,
  Nota,
  Suave,
  Tabla,
  Tarjeta
} from '~/components/plantilla'
import { fijo, pt, useCampana, type Version } from '~/utils'

type Numero = { numero: number }

const Diapositiva14 = ({ numero }: Numero) => (
  <Diapositiva titulo='Campaña comparativa: diseño' numero={numero}>
    <Columnas columnas='1fr 1.05fr'>
      <Bloque tam={16}>
        <ul>
          <li>Un factor, la versión del sistema, con dos niveles.</li>
          <li>
            Las dos versiones compartieron el dispositivo, un MacBook Air M4 con su cámara a 1280 ×
            720, el cliente, la red del domicilio y las fotografías.
          </li>
          <li>Bloques intercalados por pares, con el orden sorteado con la semilla 1630188686.</li>
          <li>
            Criterio fijado antes de medir: un evento cumple si su recorrido es de 10 s o menos, y
            una versión cumple si lo hacen al menos 57 de sus 60 eventos de C.
          </li>
        </ul>
      </Bloque>
      <Bloque>
        <Tabla
          cabecera={['Parte', 'Qué mide', 'Eventos']}
          alinear={['center', 'left', 'right']}
          columnas={['auto', 'fr', 'auto']}
          filas={[
            ['A', 'Captura, como en 2023', '2000'],
            ['R', 'Envío y tránsito, como en 2023', '2000'],
            ['B', 'Reenvío emparejado de 27 fotografías fijas en 13 rondas', '351'],
            ['C', 'Operación: el autor pulsa una tecla que hace de botón', '60']
          ]}
        />
        <Suave>
          Eventos por versión. El equipo de cada servidor, la ubicación de cada intermediario y los
          servicios de terceros no pudieron igualarse, y forman parte de cada versión.
        </Suave>
      </Bloque>
    </Columnas>
  </Diapositiva>
)

const Diapositiva15 = ({ numero }: Numero) => (
  <Diapositiva titulo='Orden de ejecución' numero={numero}>
    <Columnas columnas='1.3fr 1fr'>
      <Bloque>
        <Tabla
          cabecera={['Sesión', 'Partes', 'Aviso']}
          alinear={['center', 'left', 'center']}
          columnas={['auto', 'fr', 'auto']}
          filas={[
            ['S1', 'A, par 1. R, par 1', 'Activo'],
            ['S2', 'Calentamiento. B, ronda 1. C, pares 1 a 6', 'Activo'],
            ['S3', 'A, par 2. R, par 2', 'Activo'],
            ['S4', 'Calentamiento. B, rondas 2 a 13', 'Desactivado'],
            ['S5', 'Calentamiento. C, pares 7 a 12', 'Activo']
          ]}
        />
        <Suave>A: captura · R: envío y tránsito · B: reenvío emparejado · C: operación</Suave>
      </Bloque>
      <Bloque tam={16}>
        <ul>
          <li>
            Cada sesión con B o C empezó con un evento de calentamiento por versión, fuera del
            análisis.
          </li>
          <li>El aviso se midió en la ronda 1 de B y en toda la parte C.</li>
          <li>Un bloque interrumpido se repetía completo en la misma posición.</li>
          <li>El desfase de cada reloj se midió al empezar y al terminar cada sesión.</li>
        </ul>
      </Bloque>
    </Columnas>
  </Diapositiva>
)

// invertida: para la diapositiva 16, donde las barras de 2026 van a la izquierda.
const Leyenda: FC<{ corta?: boolean; titulo?: string; invertida?: boolean }> = ({
  corta = false,
  titulo,
  invertida = false
}) => {
  const orden: [Version, Version] = invertida ? [2026, 2023] : [2023, 2026]

  return (
    <p className='leyenda' style={{ fontSize: pt(13) }}>
      {orden.map(v => (
        <Muestra key={v} color={v === 2023 ? color2023 : color2026}>
          {corta ? `${v}` : `Versión de ${v}`}
        </Muestra>
      ))}
      {titulo ? <span className='suave'>{titulo}</span> : null}
    </p>
  )
}

const Diapositiva16 = ({ numero }: Numero) => {
  const { recorridoC, criterio, histograma } = useCampana()
  const columna = (v: Version) => [
    <Cifra key='m' valor={`${fijo(recorridoC[v], 2)} s`} etiqueta='mediana' tam={32} />,
    <Cifra
      key='d'
      valor={`${criterio[v].enDiez} de ${criterio[v].eventos}`}
      etiqueta='en 10 s o menos'
      tam={24}
    />,
    <Cifra key='p' valor={`${fijo(criterio[v].p95, 2)} s`} etiqueta='percentil 95' tam={24} />,
    <p key='c'>{criterio[v].cumple ? 'Cumple el criterio' : 'No cumple el criterio'}</p>
  ]
  const [c23, c26] = [columna(2023), columna(2026)]

  return (
    <Diapositiva titulo='Recorrido en operación (parte C)' numero={numero}>
      <Columnas columnas='auto 1fr' separacion={0.35}>
        <Bloque>
          <Leyenda invertida />
          <GraficoEsperado>
            <HistogramaRecorrido filas={histograma} />
          </GraficoEsperado>
        </Bloque>
        <Bloque tam={15}>
          <Esperado bloque>
            <div className='cifras'>
              <Suave tam={14}>2023</Suave>
              <Suave tam={14}>2026</Suave>
              {c23.flatMap((c, i) => [c, c26[i]])}
            </div>
          </Esperado>
        </Bloque>
      </Columnas>
      <Nota>
        Recorrido medido con el reloj del dispositivo, desde la pulsación hasta la llegada del
        resultado. No incluye la entrega de WhatsApp en el teléfono.
      </Nota>
    </Diapositiva>
  )
}

const Diapositiva17 = ({ numero }: Numero) => {
  const { tramosC, recorridoB } = useCampana()

  return (
    <Diapositiva titulo='¿Dónde cambia el tiempo?' numero={numero}>
      <Columnas columnas='auto 1fr'>
        <Bloque>
          <Leyenda corta titulo='Mediana de cada tramo en la parte C (s)' />
          <GraficoEsperado>
            <BarrasTramos filas={tramosC} />
          </GraficoEsperado>
        </Bloque>
        <Bloque tam={15}>
          <Esperado bloque>
            <ul>
              <li>La búsqueda explica la mayor parte de la diferencia.</li>
              <li>El arranque y la captura, en el dispositivo, no cambian.</li>
              <li>
                El aviso dura lo mismo con Twilio y con OpenWA. En 2023 lo precede la subida de la
                fotografía.
              </li>
            </ul>
            <Espacio alto={0.12} />
            <Tarjeta titulo='Reenvío emparejado (B)'>
              El recorrido de 2026 fue menor en los 351 pares: {fijo(recorridoB[2026], 2)} s frente
              a {fijo(recorridoB[2023], 2)} s de mediana.
            </Tarjeta>
          </Esperado>
        </Bloque>
      </Columnas>
      <Nota>
        Las medianas de los tramos no suman la mediana del recorrido. Los tramos con dos relojes van
        sin corregir el desfase.
      </Nota>
    </Diapositiva>
  )
}

const Diapositiva18 = ({ numero }: Numero) => (
  <Diapositiva titulo='Decisiones ante registrados y no registrados' numero={numero}>
    <Columnas columnas='1.3fr 1fr'>
      <Bloque>
        <Esperado bloque>
          <Tabla
            cabecera={['Conjunto fijo de B, por fotografía', '2023', '2026']}
            alinear={['left', 'center', 'center']}
            columnas={['fr', 'auto', 'auto']}
            filas={[
              ['No registrados aceptados como alguien (de 18)', '11', '0'],
              ['Registrados con otra identidad (de 9)', '2', '0'],
              ['Registrados rechazados (de 9)', '0', '1'],
              ['Parte C: el autor reconocido (de 60 pulsaciones)', '59', '58']
            ]}
            resaltar={[3]}
          />
        </Esperado>
        <Suave>
          Nueve fotografías de tres personas registradas y dieciocho de tres no registradas,
          reenviadas en trece rondas.{' '}
          <Esperado>Cada fotografía recibió la misma decisión en las trece rondas.</Esperado>
        </Suave>
      </Bloque>
      <Bloque tam={16}>
        <Esperado bloque>
          <ul>
            <li>
              2023 acepta la primera referencia que supera 0.5. El umbral es permisivo, como
              anticipaban sus cotas.
            </li>
            <li>
              2026 cambia las aceptaciones erróneas por algunos rechazos de registrados. Es el costo
              de fijar la falsa aceptación en 10<sup>−4</sup>.
            </li>
            <li>
              En C, la de 2023 no detectó rostro en una pulsación, y la de 2026 dejó dos por debajo
              del umbral.
            </li>
          </ul>
        </Esperado>
      </Bloque>
    </Columnas>
  </Diapositiva>
)

export { Diapositiva14, Diapositiva15, Diapositiva16, Diapositiva17, Diapositiva18 }
