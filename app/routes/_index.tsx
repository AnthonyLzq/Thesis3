import type { LoaderFunctionArgs } from '@remix-run/node'
import { useLoaderData } from '@remix-run/react'
import { HashNavigation, Keyboard } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

import { cargarPresentacion } from '~/datos.server'
import { diapositivas } from '~/diapositivas'
import { ContextoPresentacion, type DatosPresentacion } from '~/utils'

export const loader = ({ request }: LoaderFunctionArgs) => cargarPresentacion(request)

// Presentación: una diapositiva por pantalla. Se avanza con las flechas del teclado, y la
// dirección lleva el número de la diapositiva (/#16), de modo que al recargar no se pierde.
const App = () => {
  const datos = useLoaderData<DatosPresentacion>()

  return (
    <ContextoPresentacion.Provider value={datos}>
      <Swiper
        spaceBetween={30}
        keyboard={{ enabled: true }}
        hashNavigation={{ watchState: true, replaceState: true }}
        modules={[Keyboard, HashNavigation]}
        className='presentacion'
      >
        {diapositivas.map((D, i) => (
          <SwiperSlide key={i} data-hash={String(i + 1)}>
            <D numero={i + 1} />
          </SwiperSlide>
        ))}
      </Swiper>
    </ContextoPresentacion.Provider>
  )
}

export default App
