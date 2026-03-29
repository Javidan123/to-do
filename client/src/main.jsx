import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router-dom'
import { routes } from './routes/main.routes'
import './style.scss'

createRoot(document.getElementById('root')).render(
  <div className="body">
    <RouterProvider router={routes} />
  </div>
)
