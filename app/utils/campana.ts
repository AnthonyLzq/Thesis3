import { createContext, useContext } from 'react'

export type Version = 2023 | 2026

type PorVersion<T> = Record<Version, T>

// Cifras de la campaña comparativa que usa la presentación, leídas de sus tablas.
export type Campana = {
  recorridoC: PorVersion<number>
  recorridoB: PorVersion<number>
  tramosC: ({ nombre: string } & PorVersion<number>)[]
  criterio: PorVersion<{ enDiez: number; eventos: number; p95: number; cumple: boolean }>
  histograma: { version: Version; desde: number; hasta: number; eventos: number }[]
}

// marcas: con «?marcas=si» en la dirección, los valores esperados salen en azul,
// como en la copia con marcas de la presentación en Typst.
export type DatosPresentacion = { campana: Campana; marcas: boolean }

const ContextoPresentacion = createContext<DatosPresentacion | null>(null)

const useDatos = () => {
  const datos = useContext(ContextoPresentacion)

  if (!datos) throw new Error('Falta ContextoPresentacion.Provider')

  return datos
}

const useCampana = () => useDatos().campana

const useMarcas = () => useDatos().marcas

export { ContextoPresentacion, useCampana, useMarcas }
