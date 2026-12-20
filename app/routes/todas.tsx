import type { LoaderFunctionArgs, MetaFunction } from '@remix-run/node'
import { useLoaderData } from '@remix-run/react'

import { cargarPresentacion } from '~/datos.server'
import { diapositivas } from '~/diapositivas'
import { ContextoPresentacion, type DatosPresentacion } from '~/utils'

export const loader = ({ request }: LoaderFunctionArgs) => cargarPresentacion(request)

export const meta: MetaFunction = () => [{ title: 'Todas las diapositivas' }]

// Todas las diapositivas una debajo de otra, para revisarlas de un vistazo o imprimirlas:
// al imprimir desde el navegador sale una diapositiva por página de 13.333 × 7.5 pulgadas.
const Todas = () => {
  const datos = useLoaderData<DatosPresentacion>()

  return (
    <ContextoPresentacion.Provider value={datos}>
      <main className='todas'>
        {diapositivas.map((D, i) => (
          <D key={i} numero={i + 1} />
        ))}
      </main>
    </ContextoPresentacion.Provider>
  )
}

export default Todas
