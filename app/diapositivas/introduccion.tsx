// Diapositivas 1 a 6: portada, contenido, problema, preguntas, objetivos y diseño.
import type { CSSProperties, FC, ReactNode } from 'react'

import {
  Bloque,
  Columnas,
  Diapositiva,
  Espacio,
  Portada,
  Suave,
  Tarjeta
} from '~/components/plantilla'
import { pt, pulg } from '~/utils'

type Numero = { numero: number }

// Separación entre elementos de una lista, en em, como el `spacing` de Typst.
export const entre = (em: number) => ({ '--entre': `${em - 0.5}em` }) as CSSProperties

const Diapositiva01 = () => (
  <Portada
    titulo='Sistema de timbre con reconocimiento facial y comunicación MQTT: latencia por etapas, evaluación del componente de reconocimiento y comparación de dos versiones'
    autor='Steve Anthony Luzquiños Agama'
    asesor='Mg. Yuri Nuñez Medrano'
    gradoAsesor='Magíster en Ciencias con mención en Ingeniería de Sistemas'
    fecha='Diciembre - 2026'
  />
)

const Diapositiva02 = ({ numero }: Numero) => (
  <Diapositiva titulo='Contenido' numero={numero} tam={24}>
    <Espacio alto={0.2} />
    <ol style={entre(1)}>
      <li>Problema, preguntas y objetivos</li>
      <li>Versión de 2023 y sus mediciones</li>
      <li>Evaluación del componente de reconocimiento</li>
      <li>Versión de 2026</li>
      <li>Campaña comparativa</li>
      <li>Conclusiones y trabajos futuros</li>
    </ol>
  </Diapositiva>
)

const Diapositiva03 = ({ numero }: Numero) => (
  <Diapositiva titulo='Planteamiento del problema' numero={numero} tam={22}>
    <ul>
      <li>
        Quien llama a la puerta debe ser reconocido mientras todavía espera, y el resultado
        debe llegar al residente.
      </li>
      <li>
        Con un dispositivo de bajo costo junto al timbre, eso combina dos tecnologías:{' '}
        <strong>MQTT</strong>, que lleva la fotografía a un servidor, y un{' '}
        <strong>modelo de reconocimiento facial</strong>.
      </li>
      <li>
        En la literatura revisada:
        <ul>
          <li>los trabajos sobre MQTT se validan con cargas pequeñas, no con fotografías.</li>
          <li>ninguno mide el retardo por etapas desde la captura hasta la decisión.</li>
          <li>las tasas de error disponibles proceden de 20 a 50 personas registradas.</li>
        </ul>
      </li>
      <li>
        La versión de 2023 dependía de cuatro servicios en la nube de terceros y de un modelo
        elegido sin comparar alternativas.
      </li>
    </ul>
  </Diapositiva>
)

const Pregunta: FC<{ n: number; donde: string; children: ReactNode }> = ({ n, donde, children }) => (
  <div
    className='columnas'
    style={{ gridTemplateColumns: `${pulg(0.55)} 1fr ${pulg(2.3)}`, columnGap: pt(12) }}
  >
    <span className='granate-negrita' style={{ fontSize: pt(24), lineHeight: 1 }}>
      P{n}
    </span>
    <p>{children}</p>
    <span className='suave' style={{ fontSize: pt(14), textAlign: 'right' }}>
      {donde}
    </span>
  </div>
)

const Diapositiva04 = ({ numero }: Numero) => (
  <Diapositiva titulo='Preguntas de investigación' numero={numero} tam={21}>
    <Pregunta n={1} donde='Campañas de 2023'>
      ¿Cuánto tarda cada etapa del recorrido de la fotografía en la versión de 2023?
    </Pregunta>
    <Espacio alto={0.24} />
    <Pregunta n={2} donde='Evaluación del componente'>
      ¿Qué capacidad tiene el modelo de 2023 para distinguir personas, frente a alternativas
      actuales?
    </Pregunta>
    <Espacio alto={0.24} />
    <Pregunta n={3} donde='Evaluación del componente'>
      ¿Qué tasas de error tiene su umbral, qué umbral corresponde al modelo de reemplazo y cuánto
      varía el rendimiento entre grupos demográficos?
    </Pregunta>
    <Espacio alto={0.24} />
    <Pregunta n={4} donde='Campaña comparativa'>
      ¿Cuánto difieren las etapas, el aviso y las decisiones entre la versión de 2023 y la de
      2026, medidas con el mismo protocolo?
    </Pregunta>
  </Diapositiva>
)

const Objetivo: FC<{ n: number; children: ReactNode }> = ({ n, children }) => (
  <div className='columnas' style={{ gridTemplateColumns: `${pulg(0.62)} 1fr`, columnGap: pt(6) }}>
    <span className='granate-negrita'>OE{n}</span>
    <span>{children}</span>
  </div>
)

const Diapositiva05 = ({ numero }: Numero) => (
  <Diapositiva titulo='Objetivos' numero={numero} tam={16}>
    <Tarjeta titulo='Objetivo general'>
      Implementar un sistema que, al accionarse un timbre, capture una fotografía, la transmita
      por MQTT a un servidor, determine si el rostro corresponde a un allegado registrado y
      comunique el resultado. Además, caracterizar su comportamiento temporal, evaluar su
      componente de reconocimiento y compararlo con una segunda versión, autoalojada.
    </Tarjeta>
    <Espacio alto={0.2} />
    <Columnas columnas='1fr 1fr 1fr' separacion={0.25}>
      <Bloque style={{ gap: pt(4) }}>
        <Suave tam={14}>Versión de 2023</Suave>
        <Objetivo n={1}>Comunicación por MQTT y latencia de tránsito</Objetivo>
        <Objetivo n={2}>Captura y envío, con sus latencias por separado</Objetivo>
        <Objetivo n={3}>Búsqueda de coincidencia, su resultado y su duración</Objetivo>
        <Objetivo n={4}>Envío del resultado por mensajería instantánea</Objetivo>
      </Bloque>
      <Bloque style={{ gap: pt(4) }}>
        <Suave tam={14}>Evaluación</Suave>
        <Objetivo n={5}>
          Evaluar el modelo de 2023 frente a alternativas, medir las tasas de su umbral, derivar
          un umbral para el reemplazo y cuantificar las diferencias entre grupos
        </Objetivo>
      </Bloque>
      <Bloque style={{ gap: pt(4) }}>
        <Suave tam={14}>Versión de 2026 y comparación</Suave>
        <Objetivo n={6}>Versión autoalojada con el modelo elegido, y cliente adaptado a ella</Objetivo>
        <Objetivo n={7}>
          Medir las dos versiones con un mismo protocolo y comparar etapas, aviso y decisiones
        </Objetivo>
      </Bloque>
    </Columnas>
  </Diapositiva>
)

const Estudio: FC<{ titulo: string; pie: string; children: ReactNode }> = ({ titulo, pie, children }) => (
  <Tarjeta titulo={titulo}>
    <Suave tam={14}>{pie}</Suave>
    <Espacio alto={0.05} />
    <p>{children}</p>
  </Tarjeta>
)

const Diapositiva06 = ({ numero }: Numero) => (
  <Diapositiva titulo='Tres estudios, una pregunta cada uno' numero={numero} tam={19}>
    <Espacio alto={0.1} />
    <Columnas columnas='1fr 1fr 1fr' separacion={0.3}>
      <Estudio titulo='Campañas de 2023' pie='P1 · OE1 a OE4'>
        Registros del sistema de 2023 en operación: 1000 capturas, 1000 envíos, 1000 tránsitos y
        350 búsquedas de coincidencia.
      </Estudio>
      <Estudio titulo='Evaluación del componente' pie='P2 y P3 · OE5'>
        Cinco modelos sobre cuatro conjuntos públicos con verdad de referencia, y BFW con
        anotación demográfica para el umbral y los grupos.
      </Estudio>
      <Estudio titulo='Campaña comparativa' pie='P4 · OE6 y OE7'>
        Las dos versiones medidas con un mismo protocolo, con el orden sorteado y un criterio de
        retardo fijado antes de medir.
      </Estudio>
    </Columnas>
    <Espacio alto={0.3} />
    <Suave tam={16}>
      Investigación aplicada, de alcance descriptivo y comparativo, con enfoque cuantitativo.
    </Suave>
  </Diapositiva>
)

export { Diapositiva01, Diapositiva02, Diapositiva03, Diapositiva04, Diapositiva05, Diapositiva06 }
