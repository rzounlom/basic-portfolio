import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Spinner,
  Alert,
  Badge,
} from "react-bootstrap";
import {
  FaEye,
  FaSpinner,
  FaExclamationTriangle,
  FaBoxes,
} from "react-icons/fa";
import NavigationBar from "../components/Navbar";

// Define the Product interface for TypeScript
interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  image: string;
  inStock: boolean;
}

/**
 * ProductsPage Component
 *
 * This page demonstrates several important React Router and React concepts:
 *
 * 1. Data fetching with loading states
 * 2. Error handling for failed requests
 * 3. Using Link component to navigate to dynamic routes
 * 4. Conditional rendering based on data state
 *
 * Key concepts demonstrated:
 * - useState for managing component state (loading, error, data)
 * - useEffect for side effects (data fetching)
 * - Loading spinners and error handling
 * - Link navigation to dynamic routes with parameters
 */
const ProductsPage: React.FC = () => {
  // State management for the component
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // useEffect hook runs after the component mounts
  // This is where we perform side effects like data fetching
  useEffect(() => {
    // Function to fetch products data
    const fetchProducts = async () => {
      try {
        setLoading(true);
        setError(null);

        // Simulate API call with a delay to show loading state
        // In a real app, this would be an actual API endpoint
        await new Promise((resolve) => setTimeout(resolve, 1500));

        // Simulated product data
        const mockProducts: Product[] = [
          {
            id: 1,
            name: "React Router Masterclass",
            description:
              "Complete guide to React Router v6 with real-world examples",
            price: 49.99,
            category: "Course",
            image:
              "https://via.placeholder.com/300x200/007bff/ffffff?text=React+Router",
            inStock: true,
          },
          {
            id: 2,
            name: "Advanced React Patterns",
            description: "Learn advanced React patterns and best practices",
            price: 79.99,
            category: "Course",
            image:
              "https://via.placeholder.com/300x200/28a745/ffffff?text=React+Patterns",
            inStock: true,
          },
          {
            id: 3,
            name: "TypeScript for React",
            description:
              "Master TypeScript integration with React applications",
            price: 59.99,
            category: "Course",
            image:
              "https://via.placeholder.com/300x200/17a2b8/ffffff?text=TypeScript",
            inStock: false,
          },
          {
            id: 4,
            name: "State Management with Redux",
            description: "Comprehensive guide to Redux and state management",
            price: 69.99,
            category: "Course",
            image:
              "https://via.placeholder.com/300x200/6f42c1/ffffff?text=Redux",
            inStock: true,
          },
          {
            id: 5,
            name: "React Testing Strategies",
            description: "Learn to test React applications effectively",
            price: 44.99,
            category: "Course",
            image:
              "https://via.placeholder.com/300x200/fd7e14/ffffff?text=Testing",
            inStock: true,
          },
          {
            id: 6,
            name: "Performance Optimization",
            description:
              "Optimize your React applications for better performance",
            price: 54.99,
            category: "Course",
            image:
              "https://via.placeholder.com/300x200/dc3545/ffffff?text=Performance",
            inStock: true,
          },
        ];

        setProducts(mockProducts);
      } catch (err) {
        // Handle any errors that occur during data fetching
        setError("Failed to load products. Please try again later.");
        console.error("Error fetching products:", err);
      } finally {
        // Always set loading to false when done
        setLoading(false);
      }
    };

    // Call the fetch function
    fetchProducts();
  }, []); // Empty dependency array means this effect runs only once when component mounts

  // Loading state - show spinner while data is being fetched
  if (loading) {
    return (
      <div className="min-vh-100 d-flex flex-column">
        <NavigationBar />
        <Container className="flex-grow-1 d-flex align-items-center justify-content-center">
          <Row className="justify-content-center w-100">
            <Col md={6} className="text-center">
              <Spinner
                animation="border"
                variant="primary"
                className="mb-3"
                style={{ width: "3rem", height: "3rem" }}
              />
              <h4>Loading Products...</h4>
              <p className="text-muted">
                <FaSpinner className="me-2" />
                Fetching data from the server
              </p>
            </Col>
          </Row>
        </Container>
      </div>
    );
  }

  // Error state - show error message if data fetching failed
  if (error) {
    return (
      <div className="min-vh-100 d-flex flex-column">
        <NavigationBar />
        <Container className="flex-grow-1 d-flex align-items-center justify-content-center">
          <Row className="justify-content-center w-100">
            <Col md={6}>
              <Alert variant="danger">
                <Alert.Heading>
                  <FaExclamationTriangle className="me-2" />
                  Error Loading Products
                </Alert.Heading>
                <p>{error}</p>
                <hr />
                <Button
                  variant="outline-danger"
                  onClick={() => window.location.reload()}
                >
                  Try Again
                </Button>
              </Alert>
            </Col>
          </Row>
        </Container>
      </div>
    );
  }

  return (
    <div>
      <NavigationBar />

      <Container>
        {/* Header Section */}
        <Row className="mb-4">
          <Col>
            <h1 className="mb-3">
              <FaBoxes className="me-2" />
              Our Products
            </h1>
            <p className="lead">
              Browse our collection of React development courses and resources.
            </p>
            <Badge bg="info" className="mb-3">
              {products.length} products available
            </Badge>
          </Col>
        </Row>

        {/* Products Grid */}
        <Row>
          {products.map((product) => (
            <Col key={product.id} lg={4} md={6} className="mb-4">
              <Card className="h-100 product-card">
                <Card.Img
                  variant="top"
                  src={product.image}
                  alt={product.name}
                  style={{ height: "200px", objectFit: "cover" }}
                />
                <Card.Body className="d-flex flex-column">
                  <div className="mb-2">
                    <Badge
                      bg={product.inStock ? "success" : "danger"}
                      className="mb-2"
                    >
                      {product.inStock ? "In Stock" : "Out of Stock"}
                    </Badge>
                    <Badge bg="secondary" className="ms-2">
                      {product.category}
                    </Badge>
                  </div>

                  <Card.Title>{product.name}</Card.Title>
                  <Card.Text className="flex-grow-1">
                    {product.description}
                  </Card.Text>

                  <div className="mt-auto">
                    <div className="d-flex justify-content-between align-items-center mb-3">
                      <h5 className="text-primary mb-0">${product.price}</h5>
                    </div>

                    {/* 
                      Link component with dynamic route parameter
                      The 'to' prop uses template literals to include the product ID
                      This will navigate to /products/{product.id} when clicked
                    */}
                    <Link
                      to={`/products/${product.id}`}
                      className={`btn btn-primary w-100 ${
                        !product.inStock ? "disabled" : ""
                      }`}
                    >
                      <FaEye className="me-2" />
                      View Details
                    </Link>
                  </div>
                </Card.Body>
              </Card>
            </Col>
          ))}
        </Row>

        {/* Quick Navigation */}
        <Row className="mt-5">
          <Col>
            <Card className="bg-light">
              <Card.Body className="text-center">
                <h5>Try Dynamic Routing</h5>
                <p className="mb-3">
                  Click on any product above, or use these direct links to see
                  dynamic routing in action:
                </p>
                <div className="d-flex flex-wrap gap-2 justify-content-center">
                  {products.slice(0, 3).map((product) => (
                    <Link
                      key={product.id}
                      to={`/products/${product.id}`}
                      className="btn btn-outline-primary btn-sm"
                    >
                      {product.name}
                    </Link>
                  ))}
                </div>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default ProductsPage;
