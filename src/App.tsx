import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";

import { RouterProvider, createBrowserRouter } from "react-router-dom";

import ContactPage from "./pages/ContactPage";
import HomePage from "./pages/HomePage";
import ProjectDetailPage from "./pages/ProjectDetailPage";
import ProjectsPage from "./pages/ProjectsPage";

/**
 * This is the main router configuration for our Web Developer Portfolio site.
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
    path: "/projects",
    element: <ProjectsPage />,
  },
  {
    path: "/projects/:id", // The :id is a dynamic parameter that can be accessed with useParams
    element: <ProjectDetailPage />,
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
