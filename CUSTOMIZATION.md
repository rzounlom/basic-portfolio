# Portfolio Customization Guide

This guide will help you customize your developer portfolio site to make it your own.

## Quick Start

1. **Update Personal Information**: Edit `src/data/portfolioData.ts`
2. **Customize Projects**: Modify the projects array in the same file
3. **Update Contact Details**: Change contact information and social links
4. **Modify Styling**: Edit `src/App.css` for custom colors and effects

## Personal Information

Edit the `personal` section in `src/data/portfolioData.ts`:

```typescript
personal: {
  name: "Your Name",                    // Your full name
  title: "Your Title",                  // Your job title
  tagline: "Your personal tagline...",  // Short description
  about: "Your about text...",          // Longer about description
  approach: "Your approach text..."     // Your development approach
}
```

## Skills & Technologies

Modify the `skills` array to include your technologies:

```typescript
skills: [
  "React",
  "TypeScript",
  "Node.js", // Add/remove your skills
  "Python",
  "SQL",
  "MongoDB",
  "AWS",
  "Docker",
  "Git",
];
```

## Work Experience

Update the `experiences` array with your work history:

```typescript
experiences: [
  {
    title: "Your Job Title",
    company: "Company Name",
    period: "2020 - Present",
    description: "Your job description...",
  },
  // Add more experiences...
];
```

## Projects

Each project in the `projects` array has these properties:

```typescript
{
  id: 1,                                    // Unique ID (don't change)
  title: "Project Name",                    // Project title
  description: "Short description",         // Brief overview
  longDescription: "Detailed description",  // Full project details
  image: "image-url",                      // Project image URL
  technologies: ["React", "Node.js"],      // Technologies used
  githubUrl: "github-link",                // GitHub repository
  liveUrl: "live-demo-link",               // Live demo URL
  category: "Frontend",                    // Frontend/Backend/Full Stack
  duration: "3 months",                    // Development time
  teamSize: "Solo",                        // Team size
  challenges: ["Challenge 1", "Challenge 2"], // Key challenges
  solutions: ["Solution 1", "Solution 2"],    // Solutions implemented
  gallery: ["image1", "image2"]           // Project screenshots
}
```

### Adding New Projects

1. Copy an existing project object
2. Change the `id` to a unique number
3. Update all the content
4. Add your project images to the `gallery` array

### Project Images

- **Main Image**: Use a 800x400 placeholder or your actual project image
- **Gallery Images**: Use 300x200 images for the screenshot gallery
- **Image URLs**: Replace placeholder URLs with your actual image URLs

## Contact Information

Update the `contact` section:

```typescript
contact: {
  email: "your.email@example.com",
  phone: "+1 (234) 567-8900",
  location: "Your City, State",
  github: "https://github.com/yourusername",
  linkedin: "https://linkedin.com/in/yourusername",
  twitter: "https://twitter.com/yourusername",
  availability: "Your availability message..."
}
```

## Styling Customization

### Colors

Edit `src/App.css` to change the color scheme:

```css
/* Primary colors */
.bg-primary {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
}

/* Custom color variables */
:root {
  --primary-color: #667eea;
  --secondary-color: #764ba2;
  --accent-color: #fd7e14;
}
```

### Typography

Modify font sizes and weights:

```css
.display-4 {
  font-weight: 700;
  font-size: 3.5rem;
}

.lead {
  font-size: 1.25rem;
  font-weight: 400;
}
```

### Animations

Customize hover effects and transitions:

```css
.project-card:hover {
  transform: translateY(-10px);
  box-shadow: 0 15px 50px rgba(0, 0, 0, 0.2);
}

.btn:hover {
  transform: translateY(-3px);
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.25);
}
```

## Adding New Pages

To add new pages:

1. Create a new component in `src/pages/`
2. Add the route to `src/App.tsx`
3. Add navigation link to `src/components/Navbar.tsx`

Example new page:

```typescript
// src/pages/BlogPage.tsx
import React from "react";
import { Container, Row, Col } from "react-bootstrap";
import NavigationBar from "../components/Navbar";

const BlogPage: React.FC = () => {
  return (
    <div>
      <NavigationBar />
      <Container>
        <Row>
          <Col>
            <h1>My Blog</h1>
            {/* Your blog content */}
          </Col>
        </Row>
      </Container>
    </div>
  );
};

export default BlogPage;
```

## Deployment

### Build the Project

```bash
npm run build
```

### Deploy Options

- **Netlify**: Drag and drop the `dist` folder
- **Vercel**: Connect your GitHub repository
- **GitHub Pages**: Use the `gh-pages` package
- **AWS S3**: Upload the `dist` folder to an S3 bucket

## Tips for Customization

1. **Keep it Professional**: Use high-quality images and professional language
2. **Showcase Your Best Work**: Include projects that demonstrate your skills
3. **Regular Updates**: Keep your portfolio current with new projects
4. **Mobile First**: Ensure your portfolio looks great on all devices
5. **Performance**: Optimize images and keep the site fast

## Need Help?

If you need assistance with customization:

1. Check the React Bootstrap documentation
2. Review the TypeScript interfaces in `portfolioData.ts`
3. Examine the existing components for examples
4. Use browser dev tools to inspect and modify styles

Happy customizing! 🚀
