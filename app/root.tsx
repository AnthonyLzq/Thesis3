import {
  Links,
  Meta,
  Outlet,
  Scripts,
  ScrollRestoration,
} from "@remix-run/react";
import { LinksFunction } from "@remix-run/node";

import remixImageStyles from '@udisc/remix-image/remix-image.css?url'
import swiperBundle from 'swiper/swiper-bundle.css?url'

import Nunito300 from '@fontsource/nunito/300.css?url'
import Nunito400 from '@fontsource/nunito/400.css?url'
import Nunito500 from '@fontsource/nunito/500.css?url'
import Nunito600 from '@fontsource/nunito/600.css?url'
import Nunito700 from '@fontsource/nunito/700.css?url'
import NunitoSans300 from '@fontsource/nunito-sans/300.css?url'
import NunitoSans400 from '@fontsource/nunito-sans/400.css?url'
import NunitoSans600 from '@fontsource/nunito-sans/600.css?url'
import NunitoSans700 from '@fontsource/nunito-sans/700.css?url'

import globalStyles from './styles/global.css?url'
import presentationStyles from './styles/presentation.css?url'
import contentStyles from './styles/content.css?url'
import introductionAndObjectivesStyles from './styles/introductionAndObjectives.css?url'
import previousKnowledgeStyles from './styles/previousKnowledge.css?url'
import structureAndMethodStyles from './styles/structureAndMethod.css?url'
import resultsStyles from './styles/results.css?url'
import conclusionsAndFutureWorkStyles from './styles/conclusionsAndFutureWork.css?url'
import referencesStyles from './styles/references.css?url'

export const links: LinksFunction = () => [
  {
    rel: 'stylesheet',
    href: 'https://cdnjs.cloudflare.com/ajax/libs/highlight.js/9.12.0/styles/dracula.min.css'
  },
  { rel: 'stylesheet', href: remixImageStyles },
  { rel: 'stylesheet', href: swiperBundle },
  { rel: 'stylesheet', href: globalStyles },
  { rel: 'stylesheet', href: presentationStyles },
  { rel: 'stylesheet', href: contentStyles },
  { rel: 'stylesheet', href: introductionAndObjectivesStyles },
  { rel: 'stylesheet', href: previousKnowledgeStyles },
  { rel: 'stylesheet', href: structureAndMethodStyles },
  { rel: 'stylesheet', href: resultsStyles },
  { rel: 'stylesheet', href: conclusionsAndFutureWorkStyles },
  { rel: 'stylesheet', href: referencesStyles },
  { rel: 'stylesheet', href: Nunito300 },
  { rel: 'stylesheet', href: Nunito400 },
  { rel: 'stylesheet', href: Nunito500 },
  { rel: 'stylesheet', href: Nunito600 },
  { rel: 'stylesheet', href: Nunito700 },
  { rel: 'stylesheet', href: NunitoSans300 },
  { rel: 'stylesheet', href: NunitoSans400 },
  { rel: 'stylesheet', href: NunitoSans600 },
  { rel: 'stylesheet', href: NunitoSans700 }
]

export function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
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
  return <Outlet />;
}
