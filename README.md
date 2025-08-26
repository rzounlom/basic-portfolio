# React Router v6 Basics Demo

A comprehensive demonstration of React Router v6.30.1 concepts designed to teach beginner developers the fundamentals of client-side routing in React applications.

## 🚀 Features

This demo showcases all the essential React Router concepts:

- **Route Setup**: Using `createBrowserRouter` and `RouterProvider`
- **Navigation**: `Link` component and `useNavigate` hook
- **Dynamic Routes**: URL parameters with `useParams`
- **Data Fetching**: Loading states and error handling
- **Form Handling**: Navigation after form submission
- **Persistent Navigation**: Navbar that appears on all pages

## 📁 Project Structure

```
src/
├── App.tsx                 # Main router configuration
├── components/
│   └── Navbar.tsx         # Persistent navigation component
├── pages/
│   ├── HomePage.tsx       # Landing page with navigation examples
│   ├── AboutPage.tsx      # Demonstrates useNavigate hook
│   ├── ProductsPage.tsx   # Data fetching with loading states
│   ├── ProductDetailPage.tsx # Dynamic routing with useParams
│   └── ContactPage.tsx    # Form handling and navigation
└── App.css               # Custom styling
```

## 🛠️ Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open [http://localhost:5173](http://localhost:5173) in your browser

## 📚 Learning Concepts

### 1. Router Setup (`src/App.tsx`)

The main router configuration demonstrates:

- `createBrowserRouter`: Modern router setup using HTML5 History API
- Route configuration with paths and components
- Dynamic route parameters (`/products/:id`)

```typescript
const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/products/:id", // Dynamic parameter
    element: <ProductDetailPage />,
  },
]);
```

### 2. Navigation Components (`src/components/Navbar.tsx`)

The persistent navbar shows:

- `Link` component for declarative navigation
- `useLocation` hook for active state styling
- Bootstrap integration for responsive design

### 3. Link Component (`src/pages/HomePage.tsx`)

Demonstrates different ways to use the `Link` component:

- Simple text links
- Button-style links
- Links with icons
- Links to dynamic routes

```typescript
<Link to="/about" className="btn btn-primary">
  About Us
</Link>

<Link to={`/products/${product.id}`}>
  View Details
</Link>
```

### 4. useNavigate Hook (`src/pages/AboutPage.tsx`)

Shows programmatic navigation patterns:

- Basic navigation: `navigate('/path')`
- Go back: `navigate(-1)`
- Replace current page: `navigate('/path', { replace: true })`

```typescript
const navigate = useNavigate();

// Navigate to products page
navigate("/products");

// Go back one page
navigate(-1);

// Replace current page in history
navigate("/products", { replace: true });
```

### 5. Data Fetching with Loading States (`src/pages/ProductsPage.tsx`)

Demonstrates:

- `useState` for managing loading, error, and data states
- `useEffect` for side effects (data fetching)
- Loading spinners and error handling
- Conditional rendering based on state

```typescript
const [products, setProducts] = useState<Product[]>([]);
const [loading, setLoading] = useState(true);
const [error, setError] = useState<string | null>(null);

useEffect(() => {
  const fetchProducts = async () => {
    try {
      setLoading(true);
      // Simulate API call
      const data = await fetchProductsFromAPI();
      setProducts(data);
    } catch (err) {
      setError("Failed to load products");
    } finally {
      setLoading(false);
    }
  };

  fetchProducts();
}, []);
```

### 6. Dynamic Routes with useParams (`src/pages/ProductDetailPage.tsx`)

Shows how to:

- Access URL parameters with `useParams`
- Fetch data based on route parameters
- Handle invalid parameters
- Create breadcrumb navigation

```typescript
const { id } = useParams<{ id: string }>();

useEffect(() => {
  if (id) {
    fetchProductById(Number(id));
  }
}, [id]);
```

### 7. Form Handling (`src/pages/ContactPage.tsx`)

Demonstrates:

- Form state management
- Form validation
- Navigation after successful submission
- Loading states during submission

```typescript
const handleSubmit = async (e: React.FormEvent) => {
  e.preventDefault();

  if (validateForm()) {
    setIsSubmitting(true);
    try {
      await submitForm(formData);
      setIsSubmitted(true);
      // Navigate to home page after 3 seconds
      setTimeout(() => navigate("/"), 3000);
    } catch (error) {
      setError("Submission failed");
    } finally {
      setIsSubmitting(false);
    }
  }
};
```

## 🎯 Key React Router Concepts Explained

### createBrowserRouter

- Modern router setup using HTML5 History API
- Creates clean URLs without hash fragments
- Supports server-side rendering

### RouterProvider

- Component that renders the router
- Makes routing context available throughout the app
- Handles all routing logic behind the scenes

### Link Component

- Declarative navigation component
- Prevents page reloads for better UX
- Renders as an `<a>` tag but handles client-side navigation

### useNavigate Hook

- Imperative navigation function
- Useful for programmatic navigation (form submissions, conditional navigation)
- Returns a function that can navigate to different routes

### useParams Hook

- Extracts parameters from the current URL
- Essential for dynamic routes
- Returns an object with parameter key-value pairs

### useLocation Hook

- Returns the current location object
- Useful for determining active navigation items
- Provides access to pathname, search, and hash

## 🎨 Styling

The demo uses:

- **React Bootstrap**: For UI components and responsive design
- **React Icons**: For consistent iconography
- **Custom CSS**: For enhanced visual effects and animations

## 🧪 Testing the Demo

1. **Home Page**: Navigate between different sections using the navbar
2. **About Page**: Try the navigation examples to see `useNavigate` in action
3. **Products Page**: Watch the loading state, then click on products to see dynamic routing
4. **Product Detail Page**: Notice how the URL changes and content updates based on the ID
5. **Contact Page**: Fill out the form to see navigation after submission

## 📖 Additional Resources

- [React Router Documentation](https://reactrouter.com/)
- [React Router v6 Migration Guide](https://reactrouter.com/docs/en/v6/upgrading/v5)
- [React Bootstrap Documentation](https://react-bootstrap.github.io/)
- [React Icons](https://react-icons.github.io/react-icons/)

## 🤝 Contributing

This is a teaching demo, but suggestions for improvements are welcome! Feel free to:

- Add more examples
- Improve documentation
- Enhance the UI/UX
- Add more React Router features

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

**Happy Learning! 🚀**

This demo is designed to help you understand React Router v6 fundamentals through practical examples. Each component includes detailed comments explaining the concepts being demonstrated.
