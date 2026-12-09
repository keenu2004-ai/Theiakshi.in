import { ViteReactSSG } from 'vite-react-ssg'
import routes from './routes'
import '@fontsource-variable/inter-tight'
import '@fontsource/ibm-plex-mono/400.css'
import '@fontsource/ibm-plex-mono/500.css'
import './styles/index.css'
export const createRoot = ViteReactSSG({ routes })
