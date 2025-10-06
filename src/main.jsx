import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import Layout from './Component/Layout/Layout.jsx'
import Home from './Component/Home/Home.jsx'
import './index.css'
import App from './App.jsx'
import { createBrowserRouter, createRoutesFromElements, Route, RouterProvider } from 'react-router-dom'
import About from './Component/About/About.jsx'
import Contact from './Component/Contact/Contact.jsx'
import User from './Component/User/User.jsx'
import Githube, { githubeInfo } from './Component/Githube/Githube.jsx'

// const router=createBrowserRouter([
//   {
//     path:"/",
//     element: <Layout />,
//     children:[
//       {
//         path:"home",
//         element:<Home />
//       },
//       {
//         path :"about",
//         element: <About />
//       },
//       {
//         path :"contact",
//         element: <Contact />
//       }
//     ]

//   }
// ])

const router=createBrowserRouter(
  createRoutesFromElements(
    <Route path='/' element={<Layout/>}>
      <Route path='home' element={<Home/>} />
      <Route path='about' element={<About/>} />
      <Route path='contact' element={<Contact/>} />
      <Route path="home/user/:userId" element={<User />} />
      <Route
      loader={githubeInfo}
      path='githube' element={<Githube /> }/>

    </Route>
  )
)

createRoot(document.getElementById('root')).render(
  <StrictMode>
   <RouterProvider router={router} />
  </StrictMode>,
)
