# University Portal Frontend

A modern, responsive University Portal Frontend built with React, Vite, and Tailwind CSS. This application provides an intuitive interface for students to manage their academic activities including course enrollment, profile management, and dashboard overview.

## Features

- 🔐 **Login Page** - Secure authentication interface with modern design
- 📊 **Student Dashboard** - Overview of courses, GPA, credits, and upcoming events
- 📚 **Course Details** - Detailed view of individual courses with assignments and exams
- ✍️ **Course Registration** - Browse and enroll in available courses
- 👤 **Profile Management** - Edit personal and academic information

## Tech Stack

- **React 18** - UI library
- **React Router** - Client-side routing
- **Vite** - Build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Icon library

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Install dependencies:
```bash
npm install
```

2. Start the development server:
```bash
npm run dev
```

3. Open your browser and navigate to `http://localhost:5173`

### Building for Production

```bash
npm run build
```

The built files will be in the `dist` directory.

## Project Structure

```
src/
├── components/       # Reusable components (Layout, Header, Sidebar)
├── pages/          # Page components (Login, Dashboard, etc.)
├── App.jsx         # Main app component with routing
├── main.jsx        # Entry point
└── index.css       # Global styles and Tailwind imports
```

## Pages

- **Login** (`/login`) - Authentication page
- **Dashboard** (`/dashboard`) - Student overview and statistics
- **Course Details** (`/courses/:id`) - Individual course information
- **Registration** (`/registration`) - Course enrollment interface
- **Profile** (`/profile`) - User profile management

## Features in Detail

### Responsive Design
- Mobile-first approach
- Breakpoints for tablet and desktop views
- Collapsible sidebar on mobile devices

### User Experience
- Smooth navigation between pages
- Clean and modern UI design
- Intuitive user interactions
- Loading states and feedback

### Authentication
- Simple login flow (ready for backend integration)
- Protected routes
- Session management

## Customization

The application uses Tailwind CSS with a custom color scheme. You can modify colors in `tailwind.config.js`:

```js
colors: {
  primary: {
    // Your custom primary colors
  }
}
```

## License

MIT

