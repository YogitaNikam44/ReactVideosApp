import './global.css'
import { RouterProvider } from 'react-router-dom'
import { crudpath } from './routing/route'

const App = () => {
  return (
     <RouterProvider router={crudpath}></RouterProvider>
  )
}

export default App