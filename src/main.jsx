import { createRoot } from 'react-dom/client'
import { RouterProvider } from 'react-router'
import Router from './router/Router.jsx'
import './index.css'
import 'swiper/css/bundle'

createRoot(document.getElementById('root')).render(
 // <StrictMode>
    <RouterProvider router={Router}/>
 // </StrictMode>,
)
