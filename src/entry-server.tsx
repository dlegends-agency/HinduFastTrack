import { StrictMode } from 'react'
import { renderToString } from 'react-dom/server'
import { StaticRouter } from 'react-router-dom'
import { ThemeProvider } from './context/ThemeContext'
import { AppRoutes } from './App'
import { getPrerenderPaths, getRouteHead } from './data/routeHead'

export function renderRoute(url: string) {
  const html = renderToString(
    <StrictMode>
      <ThemeProvider>
        <StaticRouter location={url}>
          <AppRoutes />
        </StaticRouter>
      </ThemeProvider>
    </StrictMode>,
  )
  const head = getRouteHead(url)
  return { html, head }
}

export { getPrerenderPaths }
