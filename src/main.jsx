import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import store from './store'
import Landing from './pages/Landing'
import ConferenceEvent from './pages/ConferenceEvent'
import './index.css'

const router = createBrowserRouter([
  { path: '/', element: <Landing /> },
  { path: '/planner', element: <ConferenceEvent /> },
])

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <Provider store={store}>
      <RouterProvider router={router} />
    </Provider>
  </React.StrictMode>
)