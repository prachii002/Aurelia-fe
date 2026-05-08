import Header from "./Components/Header.jsx";
import {
  Routes,
  Route,
  createBrowserRouter,
  RouterProvider,
} from "react-router-dom";
import Home from "./Links/Home.jsx";
import AboutUs from "./Links/AboutUs.jsx";
import NewArrivals from "./Links/NewArrivals.jsx";
import Engagement from "./Links/Engagement.jsx";
import Footer from "./Components/Footer.jsx";
import CollectionPage from "./Links/Collection.jsx";
import AppLayout from "./Components/Layout/AppLayout.jsx";
import Login from "./Forms/Login.jsx";
import RingProductCard from "./Cards/ProductCard.jsx";
import Explorecollection from "./Pages/Explorecollection.jsx";
import Cart from "./cart/Cart.jsx";
import Wishlist from "./cart/Wishlist.jsx";
import WishlistPage from "./cart/WishlistPage.jsx";
import ProductDetails from "./Pages/ProductDetails.jsx";
import RingsData from "./Data/Rings.json";
function App() {
  const routs = createBrowserRouter([
    {
      path: "/",
      element: <AppLayout />,
      children: [
        {
          path: "/",
          element: <Home />,
        },
        {
          path: "/collection",
          element: <CollectionPage />,
        },
        {
          path: "/engagement",
          element: <Engagement />,
        },
        {
          path: "/new-arrivals",
          element: <NewArrivals />,
        },
        {
          path: "/about-us",
          element: <AboutUs />,
        },
        { path: "/wishlist", element: <WishlistPage /> },
        {
          path: "/collections/rings",
          element: <Explorecollection />,
        },
        {
          path: "/cart",
          element: <Cart />,
        },
        {
          path: "/wishlist",
          element: <Wishlist />,
        },
        {
          path: "/product/:id",
          element: <ProductDetails products={RingsData} />,
        },
        {
          path: "/log-in",
          element: <Login />,
        },
      ],
    },
  ]);

  return <RouterProvider router={routs} />;
}

export default App;
