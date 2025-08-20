import { createBrowserRouter } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import AuthLayout from "./layouts/AuthLayout";
import HomePage from "./layouts/HomePage";
import ProductDetails from "./components/ProductDetails";
import MainLayout from "./layouts/MainLayout";
import AddNewProduct from "./pages/AddNewProduct";

const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "product",
        element: <HomePage />,
      },
      {
        path: "add-product",
        element: <AddNewProduct />,
      },
      {
        path: "product/:id",
        element: <ProductDetails />,
      },
    ],
  },
  {
    path: "/auth",
    element: <AuthLayout />,
    children: [
      {
        path: "login",
        element: <LoginPage />,
      },
      {
        path: "sign-in",
        element: <RegisterPage />,
      },
    ],
  },
]);

export default router;
