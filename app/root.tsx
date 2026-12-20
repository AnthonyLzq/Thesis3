import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "@remix-run/react";
import { LinksFunction, MetaFunction } from "@remix-run/node";

import swiperBundle from 'swiper/swiper-bundle.css?url'

import presentacionStyles from './styles/presentacion.css?url'
import graficosStyles from './styles/graficos.css?url'

export const links: LinksFunction = () => [
  { rel: 'stylesheet', href: swiperBundle },
  { rel: 'stylesheet', href: presentacionStyles },
  { rel: 'stylesheet', href: graficosStyles }
]

const titulo = 'Sistema de timbre con reconocimiento facial y comunicación MQTT'
const descripcion =
  'Latencia por etapas, evaluación del componente de reconocimiento y comparación de dos versiones'

export const meta: MetaFunction = () => {
  return [
    { title: titulo },
    { name: 'description', content: descripcion },
    {
      name: 'keywords',
      content: 'Tesis, IoT, Reconocimiento facial, MQTT, Timbre, Latencia',
    },
    { property: 'og:type', content: 'website' },
    { property: 'og:title', content: titulo },
    { property: 'og:description', content: descripcion },
    { property: 'og:locale', content: 'es_PE' }
  ]
}

const Document = ({ children, title }: { children: React.ReactNode, title?: string }) => {
  return (
    <html lang="es">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        {title ? <title>{title}</title> : null}
        <Meta />
        <Links />
      </head>
      <body>
        {children}
        <ScrollRestoration />
        <Scripts />
      </body>
    </html>
  );
}

export default function App() {
  return (
    <Document>
      <Outlet />
    </Document>
  )
}
