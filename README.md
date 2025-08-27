# Developer Portfolio

A modern, responsive web developer portfolio site built with React, TypeScript, and React Bootstrap.

## Features

- **Home/About Page**: Personal introduction, skills, and work experience
- **Projects Page**: Showcase of development projects with filtering by category
- **Project Detail Pages**: In-depth information about individual projects
- **Contact Page**: Contact form and professional contact information
- **Responsive Design**: Mobile-first approach using React Bootstrap
- **Modern UI**: Clean, professional design with smooth navigation

## Technologies Used

- **Frontend**: React 19, TypeScript
- **Styling**: React Bootstrap, Bootstrap 5
- **Icons**: React Icons
- **Routing**: React Router v6
- **Build Tool**: Vite
- **Development**: ESLint, TypeScript

## Project Structure

```
src/
├── components/
│   └── Navbar.tsx          # Navigation component
├── pages/
│   ├── HomePage.tsx        # Home/About page
│   ├── ProjectsPage.tsx    # Projects listing page
│   ├── ProjectDetailPage.tsx # Individual project page
│   └── ContactPage.tsx     # Contact form page
├── App.tsx                 # Main app with routing
└── main.tsx               # Entry point
```

## Getting Started

1. **Install dependencies**:

   ```bash
   npm install
   ```

2. **Start development server**:

   ```bash
   npm run dev
   ```

3. **Build for production**:
   ```bash
   npm run build
   ```

## Pages

### Home Page (`/`)

- Personal introduction and hero section
- Skills and technologies showcase
- Work experience timeline
- Call-to-action sections

### Projects (`/projects`)

- Grid layout of project cards
- Category filtering (Frontend, Backend, Full Stack)
- Project previews with technology tags
- Navigation to detailed project pages

### Project Detail (`/projects/:id`)

- Comprehensive project information
- Project screenshots gallery
- Technologies used
- Challenges and solutions
- Links to live demo and source code

### Contact (`/contact`)

- Professional contact form
- Contact information and social links
- Form validation and submission handling
- Professional availability information

## Customization

The portfolio is designed to be easily customizable:

- Update personal information in `HomePage.tsx`
- Modify project data in `ProjectsPage.tsx` and `ProjectDetailPage.tsx`
- Customize contact information in `ContactPage.tsx`
- Adjust styling using Bootstrap classes and custom CSS

## Deployment

The site can be deployed to any static hosting service:

- **Netlify**: Drag and drop the `dist` folder
- **Vercel**: Connect your GitHub repository
- **GitHub Pages**: Use the `gh-pages` package
- **AWS S3**: Upload the `dist` folder to an S3 bucket

## License

This project is open source and available under the [MIT License](LICENSE).
