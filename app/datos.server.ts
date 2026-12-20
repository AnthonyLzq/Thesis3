import { readFile } from 'node:fs/promises'
import { resolve } from 'node:path'

import { json } from '@remix-run/node'

import type { Campana, Version } from '~/utils'

// Carpeta con las tablas de la campaña comparativa. Por omisión son las de valores
// esperados del repositorio de la tesis, las mismas que lee la presentación en Typst.
// Cuando la campaña esté medida, basta con apuntar TABLAS a la carpeta de las tablas reales.
const carpetaPorOmision = '../../research/campana-comparativa/esperados/tablas'

const carpeta = () => resolve(process.cwd(), process.env.TABLAS ?? carpetaPorOmision)

// Lector de CSV sencillo: admite campos entre comillas con comas o comillas dobladas dentro.
const leerCsv = async (archivo: string) => {
  const texto = await readFile(resolve(carpeta(), archivo), 'utf8')
  const filas: string[][] = []

  for (const linea of texto.split(/\r?\n/)) {
    if (linea.trim() === '') continue

    const campos: string[] = []
    let actual = ''
    let entreComillas = false

    for (let i = 0; i < linea.length; i++) {
      const c = linea[i]

      if (entreComillas) {
        if (c === '"' && linea[i + 1] === '"') {
          actual += '"'
          i++
        } else if (c === '"') entreComillas = false
        else actual += c
      } else if (c === '"') entreComillas = true
      else if (c === ',') {
        campos.push(actual)
        actual = ''
      } else actual += c
    }

    campos.push(actual)
    filas.push(campos)
  }

  return filas
}

// «2.204 s» → 2.204
const segundos = (s: string) => {
  const valor = parseFloat(s.trim().replace(/ s$/, ''))

  if (Number.isNaN(valor)) throw new Error(`No es una duración: «${s}»`)

  return valor
}

const tramosC = [
  ['Arranque del cliente', 'Arranque del cliente'],
  ['Captura', 'Captura'],
  ['Publicación', 'Publicación'],
  ['Paso por el intermediario', 'Intervalo entre envío y recepción (sin corregir)'],
  ['Preparación de la búsqueda', 'Preparación de la búsqueda'],
  ['Búsqueda', 'Búsqueda'],
  ['Preparación del aviso', 'Preparación del aviso'],
  ['Aviso', 'Aviso'],
  ['Retorno del resultado', 'Retorno del resultado (sin corregir)']
] as const

const leerCampana = async (): Promise<Campana> => {
  const [medianas, criterio, histograma] = await Promise.all([
    leerCsv('medianas.csv'),
    leerCsv('criterio_DA4.csv'),
    leerCsv('recorrido_C_histograma.csv')
  ])

  const mediana = (parte: string, variable: string) => {
    const fila = medianas.find(f => f[0] === parte && f[1] === variable)

    if (!fila) throw new Error(`medianas.csv no tiene la fila ${parte} · ${variable}`)

    return { 2023: segundos(fila[2]), 2026: segundos(fila[3]) }
  }

  const cabecera = criterio[0]
  const columna = (nombre: string) => {
    const i = cabecera.indexOf(nombre)

    if (i < 0) throw new Error(`criterio_DA4.csv no tiene la columna «${nombre}»`)

    return i
  }
  const criterioDe = (version: Version) => {
    const fila = criterio.find(f => f[columna('Versión')] === String(version))

    if (!fila) throw new Error(`criterio_DA4.csv no tiene la versión ${version}`)

    return {
      enDiez: parseInt(fila[columna('En 10 s o menos')], 10),
      eventos: parseInt(fila[columna('Eventos')], 10),
      p95: segundos(fila[columna('P95')]),
      cumple: fila[columna('Cumple')] === 'sí'
    }
  }

  return {
    recorridoC: mediana('C', 'Recorrido con un solo reloj'),
    recorridoB: mediana('B', 'Recorrido con un solo reloj'),
    tramosC: tramosC.map(([nombre, variable]) => ({ nombre, ...mediana('C', variable) })),
    criterio: { 2023: criterioDe(2023), 2026: criterioDe(2026) },
    histograma: histograma.slice(1).map(f => ({
      version: f[0] === '2023' ? 2023 : 2026,
      desde: parseFloat(f[1]),
      hasta: parseFloat(f[2]),
      eventos: parseInt(f[3], 10)
    }))
  }
}

// Datos de las dos rutas. Con «?marcas=si» los valores esperados salen en azul.
const cargarPresentacion = async (request: Request) => {
  const marcas = new URL(request.url).searchParams.get('marcas') === 'si'

  return json({ campana: await leerCampana(), marcas })
}

export { cargarPresentacion }
