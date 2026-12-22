// Diapositivas 7 a 13: versión de 2023, sus mediciones, evaluación del componente de
// reconocimiento y versión de 2026.

import {
  Arquitectura,
  BarrasAnidadas,
  BarrasProporcion,
  LeyendaArquitectura
} from '~/components/graficos'
import {
  Bloque,
  Cifra,
  Columnas,
  Diapositiva,
  Espacio,
  Nota,
  Suave,
  Tabla,
  Tarjeta
} from '~/components/plantilla'
import { pulg } from '~/utils'

type Numero = { numero: number }

const Diapositiva07 = ({ numero }: Numero) => (
  <Diapositiva titulo='Versión de 2023' numero={numero}>
    <Arquitectura
      nodos={{
        dispositivo: ['Dispositivo', 'Raspberry Pi 4', 'propio'],
        intermediario: ['Intermediario MQTT', 'HiveMQ Cloud', 'terceros'],
        servidor: ['Servidor', 'Railway', 'terceros'],
        mensajeria: ['Aviso', 'Twilio', 'terceros'],
        destino: ['Residente', 'WhatsApp', 'terceros'],
        reconocimiento: ['Reconocimiento', 'Human 3.0.3', 'propio'],
        almacenamiento: ['Fotografías y usuarios', 'Supabase', 'terceros']
      }}
    />
    <LeyendaArquitectura />
    <Bloque tam={18}>
      <ul>
        <li>
          Al pulsarse el timbre, el cliente captura la fotografía y la publica en base64 por MQTT
          con TLS.
        </li>
        <li>
          El servidor descarga las fotografías registradas y declara coincidencia si la similitud
          supera 0.5.
        </li>
      </ul>
    </Bloque>
  </Diapositiva>
)

const Diapositiva08 = ({ numero }: Numero) => (
  <Diapositiva titulo='Mediciones de 2023' numero={numero}>
    <Columnas columnas='1.15fr 1fr'>
      <Bloque>
        <Tabla
          cabecera={['Magnitud', 'n', 'Media', 'Mediana', 'P95']}
          alinear={['left', 'right', 'right', 'right', 'right']}
          filas={[
            ['Captura', '1000', '1.156 s', '1.130 s', '1.232 s'],
            ['Envío', '1000', '1.370 s', '1.335 s', '1.469 s'],
            ['Tránsito', '1000', '2.468 s', '2.396 s', '2.824 s'],
            ['Comparación', '350', '2.155 s', '2.006 s', '2.581 s']
          ]}
        />
        <Espacio alto={0.12} />
        <BarrasAnidadas
          filas={[
            ['Captura', 1.156],
            ['Envío', 1.37],
            ['Tránsito', 2.468]
          ]}
        />
        <Suave>
          Medias. Las tres barras parten del mismo instante: el envío contiene la captura y el
          tránsito contiene ambas, por eso no se suman.
        </Suave>
      </Bloque>
      <Bloque tam={16}>
        <Tarjeta titulo='Coeficiente de identificación'>
          0.969 · 339 de 350 búsquedas declararon coincidencia. Es una proporción, no una
          exactitud: los registros no tienen verdad de referencia, y los 11 negativos agrupan
          fallos de adquisición y ausencias de coincidencia.
        </Tarjeta>
        <ul>
          <li>El tránsito resta marcas de dos relojes cuya sincronización no consta.</li>
          <li>La búsqueda tuvo un máximo de 20.2 s.</li>
          <li>El aviso quedó implementado, pero no se midió.</li>
        </ul>
      </Bloque>
    </Columnas>
  </Diapositiva>
)

const Diapositiva09 = ({ numero }: Numero) => (
  <Diapositiva titulo='Evaluación: cinco modelos' numero={numero}>
    <Columnas columnas='1.35fr 1fr'>
      <Bloque>
        <Tabla
          cabecera={['Modelo', 'LFW', 'CFP-FP', 'AgeDB-30', 'CALFW', 'Media']}
          alinear={['left', 'center', 'center', 'center', 'center', 'center']}
          filas={[
            ['Buffalo-L', '0.9862', '0.9998', '0.9912', '0.9774', '0.9887'],
            ['Buffalo-M', '0.9862', '0.9998', '0.9912', '0.9774', '0.9887'],
            ['Buffalo-S', '0.9419', '0.9999', '0.9888', '0.9780', '0.9772'],
            ['dlib', '0.9963', '0.9949', '0.9619', '0.9522', '0.9763'],
            ['Human', '0.9834', '0.9696', '0.8380', '0.8717', '0.9157']
          ]}
          resaltar={[4]}
        />
        <Suave>
          Área bajo la curva ROC en verificación de pares. Human es el modelo de la versión de
          2023.
        </Suave>
      </Bloque>
      <Bloque tam={17}>
        <ul>
          <li>Human quedó último: 0.9157 de media, frente a 0.9887 del mejor.</li>
          <li>Rinde bien en LFW y se degrada con la variación de edad de AgeDB-30 y CALFW.</li>
          <li>
            Buffalo-S alcanza 0.9772 con un archivo de 13.6 MB, del mismo orden que el de Human.
            Es el reemplazo elegido.
          </li>
        </ul>
      </Bloque>
    </Columnas>
  </Diapositiva>
)

const Diapositiva10 = ({ numero }: Numero) => (
  <Diapositiva titulo='El umbral de 0.5 de 2023' numero={numero}>
    <Columnas columnas='1.2fr 1fr'>
      <Bloque>
        <Tabla
          cabecera={['Conjunto', 'Piso común de los dos errores', 'Exactitud máxima']}
          alinear={['left', 'center', 'center']}
          columnas={['auto', 'fr', 'fr']}
          filas={[
            ['LFW', '6.14 %', '93.95 %'],
            ['CFP-FP', '9.17 %', '91.14 %'],
            ['AgeDB-30', '24.09 %', '76.36 %'],
            ['CALFW', '21.16 %', '79.07 %']
          ]}
        />
        <Suave>
          Cotas obtenidas de la curva ROC de cada conjunto, válidas para cualquier umbral del
          modelo de 2023.
        </Suave>
      </Bloque>
      <Bloque tam={17}>
        <ul>
          <li>
            Con 0.5, como con cualquier umbral, el modelo rechaza al menos el 6.14 % de los pares
            genuinos de LFW o acepta al menos el 6.14 % de sus impostores.
          </li>
          <li>
            La evaluación conservó la curva de cada conjunto y no la similitud de cada par. Por eso
            las tasas del umbral se acotan.
          </li>
          <li>El 0.5 procede de la documentación de la biblioteca, no de una medición.</li>
        </ul>
      </Bloque>
    </Columnas>
  </Diapositiva>
)

const Diapositiva11 = ({ numero }: Numero) => (
  <Diapositiva titulo='Umbral de 2026: 0.3435' numero={numero}>
    <Columnas columnas='1fr 1.1fr'>
      <Bloque tam={17}>
        <ul>
          <li>Conjunto BFW, con los pares ordenados por similitud.</li>
          <li>
            Objetivo fijado de antemano: una falsa aceptación por cada diez mil comparaciones
            (10<sup>−4</sup>).
          </li>
          <li>
            El umbral es el valor de similitud en que la falsa aceptación acumulada alcanza ese
            objetivo.
          </li>
          <li>
            Es una similitud coseno sobre descriptores de 512 dimensiones. No se compara con el 0.5
            de Human, que está en otra escala.
          </li>
        </ul>
      </Bloque>
      <Bloque>
        <Tabla
          cabecera={['Buffalo-S en BFW', 'Recorte central', 'Detección y alineamiento']}
          alinear={['left', 'center', 'center']}
          columnas={[pulg(2.1), pulg(1.45), pulg(1.75)]}
          filas={[
            ['Área bajo la curva', '0.9659', '0.9781'],
            ['Tasa de error igual', '0.0859', '0.0630'],
            [
              <>
                Umbral a 10<sup>−4</sup>
              </>,
              '0.3719',
              <strong key='u'>0.3435</strong>
            ],
            ['Aceptación de genuinos', '58.7 %', '74.0 %']
          ]}
        />
        <Suave>0.3435 es el umbral configurado por omisión en la versión de 2026.</Suave>
      </Bloque>
    </Columnas>
  </Diapositiva>
)

const Diapositiva12 = ({ numero }: Numero) => (
  <Diapositiva titulo='Diferencias entre grupos demográficos' numero={numero}>
    <Columnas columnas='1.45fr 1fr' separacion={0.35}>
      <Bloque>
        <Suave tam={14}>
          Buffalo-S. Aceptación de genuinos a una falsa aceptación de 10<sup>−3</sup>, con el
          umbral ajustado en cada grupo de BFW
        </Suave>
        <BarrasProporcion
          ancho={3.6}
          filas={[
            ['Hombres blancos', 0.8693],
            ['Hombres de la India', 0.7883],
            ['Mujeres blancas', 0.7751],
            ['Hombres negros', 0.7497],
            ['Mujeres negras', 0.7275],
            ['Mujeres de la India', 0.694],
            ['Hombres asiáticos', 0.6748],
            ['Mujeres asiáticas', 0.5455]
          ]}
        />
      </Bloque>
      <Bloque tam={17}>
        <Cifra
          valor='32.4 puntos'
          etiqueta='entre el mejor grupo y el peor, al mismo nivel de seguridad'
        />
        <Suave tam={14}>Calculados con los valores sin redondear (86.93 % y 54.55 %).</Suave>
        <ul>
          <li>Las mujeres asiáticas tienen la menor área bajo la curva en los cinco modelos.</li>
          <li>
            La población de usuarios del sistema no se caracterizó, de modo que el rendimiento
            global no puede trasladarse a ella.
          </li>
        </ul>
      </Bloque>
    </Columnas>
  </Diapositiva>
)

const Diapositiva13 = ({ numero }: Numero) => (
  <Diapositiva titulo='Versión de 2026' numero={numero}>
    <Arquitectura
      nodos={{
        dispositivo: ['Dispositivo', 'Cliente adaptado', 'propio'],
        intermediario: ['Intermediario MQTT', 'Mosquitto 2.1.4', 'propio'],
        servidor: ['Servidor', 'VPS con Coolify', 'propio'],
        mensajeria: ['Aviso', 'OpenWA 0.37.0', 'propio'],
        destino: ['Residente', 'WhatsApp', 'terceros'],
        reconocimiento: ['Reconocimiento', 'Buffalo-S', 'propio'],
        almacenamiento: ['Fotografías y estado', 'Disco y SQLite', 'propio']
      }}
    />
    <LeyendaArquitectura />
    <Bloque tam={18}>
      <ul>
        <li>
          Buffalo-S con ONNX Runtime: coincidencia si la similitud coseno es mayor o igual que
          0.3435.
        </li>
        <li>
          VPS: contenedor LXC con Debian 13, Docker y Coolify 4.7.10, sobre un equipo macOS de 12
          núcleos con OrbStack. El cliente se adaptó a sus temas, su carga JSON y su autoridad de
          certificación.
        </li>
      </ul>
    </Bloque>
    <Nota>
      El dispositivo llega al intermediario por un túnel TCP de Cloudflare, también un servicio de
      terceros.
    </Nota>
  </Diapositiva>
)

export {
  Diapositiva07,
  Diapositiva08,
  Diapositiva09,
  Diapositiva10,
  Diapositiva11,
  Diapositiva12,
  Diapositiva13
}
