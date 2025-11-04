# Frontend Developer Portfolio

A responsive, fast, and employer-friendly portfolio website for showcasing frontend development skills, projects, and contact information.

## Features

- **Responsive Design**: Works on mobile, tablet, and desktop devices
- **Modern Tech Stack**: Built with React and Vite for fast performance
- **Clean Code**: Semantic HTML, organized CSS, and well-structured components
- **Accessibility**: Basic ARIA attributes, keyboard navigation, and proper contrast
- **Performance Optimized**: Minified assets and efficient component structure

## Tech Stack

- **Frontend**: React (Vite)
- **Styling**: Plain CSS
- **Deployment**: Vercel/Netlify/GitHub Pages

## Project Structure

```
/src
  /components
  /pages
  /styles
  /assets
```

## Components

1. **Header** - Navigation with mobile menu
2. **Hero** - Introduction section with call-to-action buttons
3. **About** - Personal information and skills display
4. **Projects** - Filterable project showcase with tags
5. **Contact** - Form with validation and social links
6. **Footer** - Copyright and additional navigation

## Getting Started

### Prerequisites

- Node.js (v14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```bash
   cd portfolio
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:
```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### Build

Create a production build:
```bash
npm run build
```

Preview the production build:
```bash
npm run preview
```

## Deployment

This project can be deployed to:

- Vercel
- Netlify
- GitHub Pages

### Deploy to Vercel

1. Push your code to GitHub
2. Sign up/in to Vercel
3. Click "New Project"
4. Import your GitHub repository
5. Follow the deployment steps

### Deploy to Netlify

1. Build your project: `npm run build`
2. Drag and drop the `dist` folder to Netlify

### Deploy to GitHub Pages

1. Install the gh-pages package: `npm install gh-pages --save-dev`
2. Add these scripts to package.json:
   ```json
   "scripts": {
     "predeploy": "npm run build",
     "deploy": "gh-pages -d dist"
   }
   ```
3. Deploy: `npm run deploy`

## Requirements Fulfilled

✅ Semantic HTML5 markup
✅ Plain CSS (no Tailwind)
✅ Responsive design (mobile/tablet/desktop)
✅ Cross-browser compatibility
✅ Basic accessibility features
✅ Project showcase with filtering
✅ Contact form with validation
✅ Optimized images (implementation ready)
✅ Clean code organization
✅ README documentation
✅ At least 3 sample projects
✅ Smooth scrolling navigation

## Optional Features (Not Implemented)

- Dark mode toggle
- CMS integration
- Translations (i18n)
- Unit tests
- CI/CD pipeline

## License

This project is licensed under the MIT License.