import { createBrowserRouter, RouterProvider } from "react-router-dom";
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

// Import all our page components
import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ProductsPage from "./pages/ProductsPage";
import ProductDetailPage from "./pages/ProductDetailPage";
import ContactPage from "./pages/ContactPage";

/**
 * This is the main router configuration for our React Router demo.
 *
 * createBrowserRouter is the modern way to set up routing in React Router v6.
 * It creates a router that uses the HTML5 History API for clean URLs.
 *
 * The router configuration is an array of route objects, where each object defines:
 * - path: The URL path that will trigger this route
 * - element: The React component to render when this route is active
 *
 * Nested routes can be created by adding a 'children' property to any route.
 */
const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/about",
    element: <AboutPage />,
  },
  {
    path: "/products",
    element: <ProductsPage />,
  },
  {
    path: "/products/:id", // The :id is a dynamic parameter that can be accessed with useParams
    element: <ProductDetailPage />,
  },
  {
    path: "/contact",
    element: <ContactPage />,
  },
]);

/**
 * App Component
 *
 * This is the root component of our application. It wraps everything with the RouterProvider,
 * which makes the router available throughout the entire component tree.
 *
 * RouterProvider is the component that actually renders the router and handles
 * all the routing logic behind the scenes.
 */
function App() {
  return (
    <div className="App">
      <RouterProvider router={router} />
    </div>
  );
}

export default App;
