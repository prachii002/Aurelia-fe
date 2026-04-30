import Header from './Components/Header.jsx'
import { Routes, Route, createBrowserRouter, RouterProvider } from 'react-router-dom'
import Home from './Links/Home.jsx'
import AboutUs from './Links/AboutUs.jsx'
import NewArrivals from './Links/NewArrivals.jsx'
import Engagement from './Links/Engagement.jsx'
import Footer from './Components/Footer.jsx' 
import CollectionPage  from './Links/Collection.jsx';
import AppLayout from './Components/Layout/AppLayout.jsx'
function App() {
  const routs = createBrowserRouter([
    {
      path : '/',
      element : <AppLayout/>,
      children : [
        {
          path : '/',
          element : <Home/>
        },
        {
          path : '/collection',
          element : <CollectionPage/>
        },
        {
          path : '/engagement',
          element : <Engagement/>
        },
        {
          path : '/new-arrivals',
          element : <NewArrivals/>
        },
        {
          path : '/about-us',
          element : <AboutUs/>
        }
      ]       
    }
  ])

  return <RouterProvider router={routs} />

  // return (
  //   <>
  //     <Header />
  //     // <Routes>
  //     //   <Route path="/" element={<Home />} />
  //     //   <Route path="/collection" element={<CollectionPage />} />
  //     //   <Route path="/engagement" element={<Engagement />} />
  //     //   <Route path="/new-arrivals" element={<NewArrivals />} />
  //     //   <Route path="/about-us" element={<AboutUs />} />
  //     // </Routes> 

  //     <Footer /> 
  //   </>
  // )
}

export default App