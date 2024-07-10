import type { LoaderFunction, MetaFunction } from '@remix-run/node'
import { useLoaderData } from '@remix-run/react'
import { Keyboard, Pagination } from 'swiper/modules'
import { Swiper, SwiperSlide } from 'swiper/react'

import {
  ConclusionsAndFutureWork,
  Content,
  IntroductionAndObjectives,
  Presentation,
  PreviousKnowledge,
  References,
  Results,
  StructureAndMethod
} from '~/components'
import { type Data, fetchData } from '~/utils'

export const loader: LoaderFunction = async () => {
  return fetchData()
}

export const meta: MetaFunction = () => ([
  {
    property: 'title',
    content: 'Tesis II - Anthony Luzquiños',
  },
  {
    property: 'keywords',
    content: 'Tesis, Seminario, IoT, Reconocimiento Facial, MQTT, Thesis, Seminar, Facial Recognition',
  },
  {
    property: 'description',
    content: 'Seminario de Tesis II: Reconocimiento de Rostros en Tiempo Real y Comunicación usando protocolos IoT',
  },
  {
    property: 'og:type',
    content: 'website',
  },
  {
    property: 'og:url',
    content: 'https://thesis2.anthonylzq.dev',
  },
  {
    property: 'og:title',
    content: 'Tesis II',
  },
  {
    property: 'og:description',
    content: 'Seminario de Tesis II: Reconocimiento de Rostros en Tiempo Real y Comunicación usando protocolos IoT',
  },
  {
    property: 'og:locale',
    content: 'es_ES',
  },
  {
    property: 'twitter:card',
    content: 'summary_large_image',
  },
  {
    property: 'twitter:creator',
    content: '@AnthonyLzq',
  },
  {
    property: 'twitter:url',
    content: 'https://thesis2.anthonylzq.dev',
  },
  {
    property: 'twitter:title',
    content: 'Tesis II - Anthony Luzquiños',
  },
  {
    property: 'twitter:description',
    content: 'Seminario de Tesis II: Reconocimiento de Rostros en Tiempo Real y Comunicación usando protocolos IoT',
  },
  {
    property: 'google-site-verification',
    content: 'YqTKhEaCZ570ZBFrWBJmMdNCq_q5pFNKVHDKwud4qdA'
  }
])


const App = () => {
  const data = useLoaderData<Data>()

  return (
    <Swiper
      spaceBetween={30}
      pagination={{
        clickable: true
      }}
      keyboard={{
        enabled: true
      }}
      modules={[Keyboard, Pagination]}
      className='mySwiper'
    >
      <SwiperSlide>
        <Presentation />
      </SwiperSlide>
      <SwiperSlide>
        <Content />
      </SwiperSlide>
      <SwiperSlide>
        <IntroductionAndObjectives />
      </SwiperSlide>
      <SwiperSlide>
        <PreviousKnowledge />
      </SwiperSlide>
      <SwiperSlide>
        <StructureAndMethod />
      </SwiperSlide>
      <SwiperSlide>
        <Results data={data} />
      </SwiperSlide>
      <SwiperSlide>
        <ConclusionsAndFutureWork />
      </SwiperSlide>
      <SwiperSlide>
        <References />
      </SwiperSlide>
    </Swiper>
  )
}

export default App
