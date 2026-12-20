// Diapositivas 19 a 22: limitaciones, conclusiones, trabajos futuros y cierre.

import { Diapositiva, DiapositivaCentrada, Espacio, Esperado, Suave } from '~/components/plantilla'
import { fijo, pt, useCampana } from '~/utils'

import { entre } from './introduccion'

type Numero = { numero: number }

const Diapositiva19 = ({ numero }: Numero) => (
  <Diapositiva titulo='Limitaciones' numero={numero} tam={19}>
    <ul>
      <li>
        Cada versión incluye su servidor, su intermediario y sus servicios, que no pudieron
        igualarse.
      </li>
      <li>
        La campaña usó un portátil en lugar de la Raspberry Pi. El contraste con las cifras de 2023
        en el dispositivo es descriptivo.
      </li>
      <li>Un domicilio, un dispositivo y, en la parte C, una sola persona.</li>
      <li>El tránsito de 2023 y los tramos con dos relojes dependen del desfase entre ellos.</li>
      <li>
        La evaluación midió el modelo en verificación uno a uno y en un equipo de escritorio.
      </li>
      <li>
        El sistema no detecta ataques de presentación: una fotografía impresa bastaría para
        burlarlo.
      </li>
      <li>
        El límite de 10 s y la regla del 95 % son elecciones propias a partir de la Recomendación
        UIT-T G.1010.
      </li>
    </ul>
  </Diapositiva>
)

const Diapositiva20 = ({ numero }: Numero) => {
  const { recorridoC } = useCampana()

  return (
    <Diapositiva titulo='Conclusiones' numero={numero} tam={18.5}>
      <ol style={entre(0.85)}>
        <li>
          El sistema de 2023 funciona y quedó caracterizado por etapas: 2.468 s de tránsito y 2.155
          s de búsqueda en promedio. El aviso quedó implementado y no medido.
        </li>
        <li>Su modelo quedó último de cinco, y su umbral de 0.5 es permisivo.</li>
        <li>
          Buffalo-S, con un umbral de 0.3435 derivado de un objetivo de error fijado de antemano,
          lo reemplazó en la versión de 2026.
        </li>
        <li>
          <Esperado>
            La versión de 2026 redujo el recorrido en operación de {fijo(recorridoC[2023], 2)} s a{' '}
            {fijo(recorridoC[2026], 2)} s de mediana, y fue la única que cumplió el criterio de 10
            s.
          </Esperado>
        </li>
        <li>
          <Esperado>
            Cambió las aceptaciones erróneas de no registrados por algunos rechazos de registrados.
          </Esperado>
        </li>
        <li>
          Con 32.4 puntos de diferencia entre grupos, el rendimiento global no se traslada sin más
          a los usuarios reales.
        </li>
      </ol>
      <Espacio alto={0.15} />
      <Suave tam={15}>
        El sistema opera en un régimen de respuesta diferida de pocos segundos, no en tiempo real
        en sentido estricto.
      </Suave>
    </Diapositiva>
  )
}

const Diapositiva21 = ({ numero }: Numero) => (
  <Diapositiva titulo='Trabajos futuros' numero={numero} tam={21}>
    <ul>
      <li>Separar en los registros el fallo de adquisición de la ausencia de coincidencia.</li>
      <li>Medir el reconocimiento en el hardware de destino y en identificación uno a varios.</li>
      <li>Validar el umbral en otros conjuntos y medir la versión de 2026 con más usuarios.</li>
      <li>Incorporar la detección de ataques de presentación.</li>
      <li>
        Publicar una referencia a la fotografía en lugar de la imagen en base64, o reconocer en el
        propio dispositivo.
      </li>
    </ul>
  </Diapositiva>
)

const Diapositiva22 = ({ numero }: Numero) => (
  <DiapositivaCentrada numero={numero}>
    <p className='granate-negrita' style={{ fontSize: pt(54) }}>
      Gracias
    </p>
    <Espacio alto={0.2} />
    <Suave tam={24}>Preguntas</Suave>
  </DiapositivaCentrada>
)

export { Diapositiva19, Diapositiva20, Diapositiva21, Diapositiva22 }
