import React, { useState, useEffect } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import {
  Container,
  Row,
  Col,
  Card,
  Button,
  Spinner,
  Alert,
  Badge,
  Breadcrumb,
} from "react-bootstrap";
import {
  FaArrowLeft,
  FaSpinner,
  FaExclamationTriangle,
  FaShoppingCart,
  FaStar,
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
  rating: number;
  reviews: number;
  instructor: string;
  duration: string;
  level: string;
  topics: string[];
}

/**
 * ProductDetailPage Component
 *
 * This page demonstrates dynamic routing with parameters using the useParams hook.
 * The route /products/:id allows us to access the 'id' parameter from the URL.
 *
 * Key concepts demonstrated:
 * - useParams hook to access route parameters
 * - useNavigate for programmatic navigation
 * - Data fetching based on route parameters
 * - Error handling for invalid product IDs
 * - Breadcrumb navigation
 *
 * The useParams hook is essential for creating dynamic routes where the component
 * needs to respond to different parameter values in the URL.
 */
const ProductDetailPage: React.FC = () => {
  // useParams hook extracts parameters from the current URL
  // In this case, it will extract the 'id' parameter from /products/:id
  const { id } = useParams<{ id: string }>();

  // useNavigate hook for programmatic navigation
  const navigate = useNavigate();

  // Component state
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // useEffect hook to fetch product data when the component mounts or when id changes
  useEffect(() => {
    const fetchProduct = async () => {
      try {
        setLoading(true);
        setError(null);

        // Validate that id exists and is a number
        if (!id || isNaN(Number(id))) {
          throw new Error("Invalid product ID");
        }

        // Simulate API call with delay
        await new Promise((resolve) => setTimeout(resolve, 1000));

        // Mock product data - in a real app, this would be an API call
        const mockProducts: Product[] = [
          {
            id: 1,
            name: "React Router Masterclass",
            description:
              "Complete guide to React Router v6 with real-world examples. Learn everything from basic setup to advanced patterns including nested routes, data loading, and error boundaries. This comprehensive course covers all the concepts you need to build modern React applications with proper routing.",
            price: 49.99,
            category: "Course",
            image:
              "https://via.placeholder.com/600x400/007bff/ffffff?text=React+Router+Masterclass",
            inStock: true,
            rating: 4.8,
            reviews: 1247,
            instructor: "Sarah Johnson",
            duration: "8 hours",
            level: "Intermediate",
            topics: [
              "Route Setup",
              "Navigation",
              "Dynamic Routes",
              "Data Loading",
              "Error Handling",
            ],
          },
          {
            id: 2,
            name: "Advanced React Patterns",
            description:
              "Master advanced React patterns and best practices. Learn about compound components, render props, higher-order components, and custom hooks. Build scalable and maintainable React applications with industry-standard patterns.",
            price: 79.99,
            category: "Course",
            image:
              "https://via.placeholder.com/600x400/28a745/ffffff?text=Advanced+React+Patterns",
            inStock: true,
            rating: 4.9,
            reviews: 892,
            instructor: "Mike Chen",
            duration: "12 hours",
            level: "Advanced",
            topics: [
              "Compound Components",
              "Render Props",
              "HOCs",
              "Custom Hooks",
              "Performance",
            ],
          },
          {
            id: 3,
            name: "TypeScript for React",
            description:
              "Learn to integrate TypeScript with React applications effectively. Understand type safety, interfaces, generics, and how to write maintainable React code with TypeScript. Perfect for developers looking to add type safety to their React projects.",
            price: 59.99,
            category: "Course",
            image:
              "https://via.placeholder.com/600x400/17a2b8/ffffff?text=TypeScript+for+React",
            inStock: false,
            rating: 4.7,
            reviews: 1563,
            instructor: "Alex Rodriguez",
            duration: "10 hours",
            level: "Intermediate",
            topics: [
              "TypeScript Basics",
              "React Types",
              "Interfaces",
              "Generics",
              "Type Guards",
            ],
          },
          {
            id: 4,
            name: "State Management with Redux",
            description:
              "Comprehensive guide to Redux and state management in React applications. Learn about actions, reducers, middleware, and how to structure your application state effectively. Build complex applications with predictable state management.",
            price: 69.99,
            category: "Course",
            image:
              "https://via.placeholder.com/600x400/6f42c1/ffffff?text=Redux+State+Management",
            inStock: true,
            rating: 4.6,
            reviews: 2034,
            instructor: "Emily Davis",
            duration: "14 hours",
            level: "Intermediate",
            topics: [
              "Redux Core",
              "Actions & Reducers",
              "Middleware",
              "Redux Toolkit",
              "Best Practices",
            ],
          },
          {
            id: 5,
            name: "React Testing Strategies",
            description:
              "Learn to test React applications effectively using Jest, React Testing Library, and other testing tools. Master unit testing, integration testing, and end-to-end testing strategies for React components and applications.",
            price: 44.99,
            category: "Course",
            image:
              "https://via.placeholder.com/600x400/fd7e14/ffffff?text=React+Testing+Strategies",
            inStock: true,
            rating: 4.5,
            reviews: 987,
            instructor: "David Wilson",
            duration: "6 hours",
            level: "Beginner",
            topics: [
              "Jest",
              "React Testing Library",
              "Unit Testing",
              "Integration Testing",
              "E2E Testing",
            ],
          },
          {
            id: 6,
            name: "Performance Optimization",
            description:
              "Optimize your React applications for better performance. Learn about React.memo, useMemo, useCallback, code splitting, and other optimization techniques. Build fast and responsive React applications.",
            price: 54.99,
            category: "Course",
            image:
              "https://via.placeholder.com/600x400/dc3545/ffffff?text=Performance+Optimization",
            inStock: true,
            rating: 4.8,
            reviews: 1123,
            instructor: "Lisa Thompson",
            duration: "9 hours",
            level: "Advanced",
            topics: [
              "React.memo",
              "useMemo",
              "useCallback",
              "Code Splitting",
              "Profiling",
            ],
          },
        ];

        // Find the product by ID
        const foundProduct = mockProducts.find((p) => p.id === Number(id));

        if (!foundProduct) {
          throw new Error("Product not found");
        }

        setProduct(foundProduct);
      } catch (err) {
        setError(err instanceof Error ? err.message : "Failed to load product");
        console.error("Error fetching product:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchProduct();
  }, [id]); // Dependency array includes 'id' so effect runs when id changes

  // Loading state
  if (loading) {
    return (
      <div className="min-vh-100 d-flex flex-column">
        <NavigationBar />
        <Container className="flex-grow-1 d-flex align-items-center justify-content-center">
          <Row className="justify-content-center w-100">
            <Col md={8} className="text-center">
              <Spinner
                animation="border"
                variant="primary"
                className="mb-3"
                style={{ width: "3rem", height: "3rem" }}
              />
              <h4>Loading Product Details...</h4>
              <p className="text-muted">
                <FaSpinner className="me-2" />
                Fetching product information
              </p>
            </Col>
          </Row>
        </Container>
      </div>
    );
  }

  // Error state
  if (error || !product) {
    return (
      <div className="min-vh-100 d-flex flex-column">
        <NavigationBar />
        <Container className="flex-grow-1 d-flex align-items-center justify-content-center">
          <Row className="justify-content-center w-100">
            <Col md={8}>
              <Alert variant="danger">
                <Alert.Heading>
                  <FaExclamationTriangle className="me-2" />
                  Product Not Found
                </Alert.Heading>
                <p>{error || "The requested product could not be found."}</p>
                <hr />
                <div className="d-flex gap-2">
                  <Button
                    variant="outline-danger"
                    onClick={() => navigate("/products")}
                  >
                    Back to Products
                  </Button>
                  <Button
                    variant="outline-secondary"
                    onClick={() => navigate("/")}
                  >
                    Go Home
                  </Button>
                </div>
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
        {/* Breadcrumb Navigation */}
        <Breadcrumb className="mb-4">
          <Breadcrumb.Item as={Link} to="/">
            Home
          </Breadcrumb.Item>
          <Breadcrumb.Item as={Link} to="/products">
            Products
          </Breadcrumb.Item>
          <Breadcrumb.Item active>{product.name}</Breadcrumb.Item>
        </Breadcrumb>

        {/* Product Details */}
        <Row>
          <Col lg={6} className="mb-4">
            <img
              src={product.image}
              alt={product.name}
              className="img-fluid rounded"
              style={{ width: "100%", height: "auto" }}
            />
          </Col>

          <Col lg={6}>
            <div className="mb-3">
              <Badge
                bg={product.inStock ? "success" : "danger"}
                className="me-2"
              >
                {product.inStock ? "In Stock" : "Out of Stock"}
              </Badge>
              <Badge bg="secondary">{product.category}</Badge>
            </div>

            <h1 className="mb-3">{product.name}</h1>

            <div className="mb-3">
              <div className="d-flex align-items-center mb-2">
                <div className="me-2">
                  {[...Array(5)].map((_, i) => (
                    <FaStar
                      key={i}
                      className={
                        i < Math.floor(product.rating)
                          ? "text-warning"
                          : "text-muted"
                      }
                      size={16}
                    />
                  ))}
                </div>
                <span className="me-2">{product.rating}</span>
                <span className="text-muted">({product.reviews} reviews)</span>
              </div>
            </div>

            <h2 className="text-primary mb-3">${product.price}</h2>

            <p className="lead mb-4">{product.description}</p>

            <div className="mb-4">
              <h5>Course Details</h5>
              <ul className="list-unstyled">
                <li>
                  <strong>Instructor:</strong> {product.instructor}
                </li>
                <li>
                  <strong>Duration:</strong> {product.duration}
                </li>
                <li>
                  <strong>Level:</strong> {product.level}
                </li>
              </ul>
            </div>

            <div className="mb-4">
              <h5>What You'll Learn</h5>
              <ul>
                {product.topics.map((topic, index) => (
                  <li key={index}>{topic}</li>
                ))}
              </ul>
            </div>

            <div className="d-grid gap-2">
              <Button variant="primary" size="lg" disabled={!product.inStock}>
                <FaShoppingCart className="me-2" />
                {product.inStock ? "Enroll Now" : "Out of Stock"}
              </Button>

              <Button
                variant="outline-secondary"
                onClick={() => navigate("/products")}
              >
                <FaArrowLeft className="me-2" />
                Back to Products
              </Button>
            </div>
          </Col>
        </Row>

        {/* URL Parameter Information */}
        <Row className="mt-5">
          <Col>
            <Card className="bg-light">
              <Card.Body>
                <h5>Dynamic Route Parameter Demo</h5>
                <p className="mb-3">
                  This page demonstrates the <code>useParams</code> hook in
                  action:
                </p>
                <ul>
                  <li>
                    <strong>Current URL:</strong> <code>/products/{id}</code>
                  </li>
                  <li>
                    <strong>Product ID from URL:</strong> <code>{id}</code>
                  </li>
                  <li>
                    <strong>Product Name:</strong> <code>{product.name}</code>
                  </li>
                </ul>
                <p className="mb-0">
                  Try changing the URL parameter to see different products:
                  <Link
                    to="/products/1"
                    className="btn btn-sm btn-outline-primary ms-2"
                  >
                    Product 1
                  </Link>
                  <Link
                    to="/products/2"
                    className="btn btn-sm btn-outline-primary ms-2"
                  >
                    Product 2
                  </Link>
                  <Link
                    to="/products/3"
                    className="btn btn-sm btn-outline-primary ms-2"
                  >
                    Product 3
                  </Link>
                </p>
              </Card.Body>
            </Card>
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default ProductDetailPage;
