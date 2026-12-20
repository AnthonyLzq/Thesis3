# Presentación de la tesis

Versión web de la presentación de `presentacion/presentacion.typ`, con la plantilla de la Facultad de Ciencias (UNI). Usa Remix y Swiper. Las 22 diapositivas tienen el mismo contenido y la misma composición que el PDF, y se escalan a cualquier pantalla conservando la proporción de 16:9.

## Uso

Desde esta carpeta (`presentacion/Thesis3`):

```sh
pnpm install
pnpm build
pnpm start          # http://localhost:3000
```

Para trabajar en las diapositivas, `pnpm dev` recarga los cambios al guardar.

| Dirección | Qué muestra |
|---|---|
| `/` | La presentación. Se avanza con las flechas del teclado. La dirección lleva el número de la diapositiva (`/#16`), así que al recargar no se pierde. |
| `/todas` | Todas las diapositivas una debajo de otra. Al imprimir desde el navegador sale una por página, del tamaño de la plantilla. |
| `?marcas=si` | En cualquiera de las dos, los valores esperados de la campaña en azul y los gráficos que salen de sus tablas con un marco azul, como en la copia con marcas del PDF. |

Durante la presentación conviene usar la pantalla completa del navegador (F11).

## Datos de la campaña comparativa

Las diapositivas 16, 17 y 20 leen sus cifras de las tablas de la campaña al cargar la página (`app/datos.server.ts`): `medianas.csv`, `criterio_DA4.csv` y `recorrido_C_histograma.csv`. Por omisión son las de valores esperados, en `../../research/campana-comparativa/esperados/tablas`, las mismas que lee la versión en Typst. Para usar otras tablas, se indica su carpeta en `TABLAS`:

```sh
TABLAS=/ruta/a/las/tablas pnpm start
```

Los textos de la campaña escritos a mano, en las diapositivas 17 y 18, van en `<Esperado>` y se revisan a mano.

## Estructura

- `app/diapositivas/`: las diapositivas, por secciones, y su orden en `index.ts`.
- `app/components/plantilla.tsx`: portada, diapositiva, título, franja, tablas, tarjetas y cifras.
- `app/components/graficos.tsx`: diagrama de arquitectura, histograma y gráficos de barras, con una etiqueta al pasar el puntero sobre cada marca.
- `app/styles/`: medidas de la plantilla, en puntos de la diapositiva de 13.333 × 7.5 pulgadas.

Un cambio de contenido se hace en las dos versiones: aquí y en `presentacion/presentacion.typ`.
