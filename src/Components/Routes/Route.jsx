import Home from '../../assets/Pages/Home/Home'
import { createBrowserRouter } from "react-router";
import Main from '../Layouts/Main';
import Product from '../../assets/Pages/Home/Product';
const router = createBrowserRouter([
   {
    path: "/",
    Component: Main,
    children: [
      { index: true, Component: Home },
      { path: '/product', Component: Product }
 
    ],
  },
]);
export default router