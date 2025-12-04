# 🎓 Course Explorer - React Learning Platform

A modern, responsive course management and learning platform built with React, TypeScript, and Tailwind CSS. This application allows users to browse courses, track their learning progress, and provides an admin interface for user management.

## 🔗 Live Demo

**[View Live Application](#)** ← *https://react-assign-ten.vercel.app/*

---

## 📋 Table of Contents

- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Running the Application](#running-the-application)
- [Building for Production](#building-for-production)
- [Deployment](#deployment)
- [Features Implemented](#features-implemented)
- [Usage Guide](#usage-guide)
- [Type Safety](#type-safety)
- [Local Storage](#local-storage)
- [Contributing](#contributing)

---

## ✨ Features

### Must-Have Features ✅

- **📚 Course Explorer & Renderer**
  - Left sidebar with hierarchical navigation (Course → Topic → Subtopic)
  - Main content area with Markdown rendering
  - Breadcrumb navigation for easy orientation
  - Real-time search/filter functionality
  - Fully responsive design with Tailwind CSS

- **👥 Admin Dashboard**
  - Read-only user management interface
  - Clean table view with user details (name, email, role)
  - Responsive design for all screen sizes

- **♿ UX & Accessibility**
  - Full keyboard navigation support
  - ARIA labels for screen readers
  - Semantic HTML structure
  - Mobile-first responsive design
  - Graceful empty states and error handling

### Nice-to-Have Features ✅

- **📊 Progress Tracking**
  - Mark subtopics as complete/incomplete
  - Visual progress indicators at course and topic levels
  - Persistent progress storage using localStorage
  - Real-time progress percentage calculation

- **📝 Markdown Support**
  - Code blocks with syntax highlighting
  - Headers (H1, H2, H3)
  - Bold and italic text
  - Inline code formatting
  - Blockquotes
  - Lists
  - Clean prose styling

### Additional Features

- **📱 Mobile Responsive**
  - Hamburger menu for mobile navigation
  - Touch-friendly interface
  - Optimized layouts for all screen sizes

- **🎨 Modern UI/UX**
  - Clean, professional design
  - Smooth transitions and animations
  - Hover states and visual feedback
  - Color-coded progress indicators

---

## 🛠️ Tech Stack

- **Frontend Framework:** React 18.2.0
- **Language:** TypeScript 5.2.2
- **Build Tool:** Vite 5.0.8
- **Styling:** Tailwind CSS 3.4.0
- **Icons:** Lucide React 0.263.1
- **State Management:** React Hooks (useState, useEffect)
- **Data Persistence:** localStorage API
- **Type Checking:** TypeScript with strict mode

---

## 📂 Project Structure

```
course-explorer/
├── public/                      # Static assets
├── src/
│   ├── constants/
│   │   ├── coursesData.ts      # Course data (JSON structure)
│   │   └── userData.ts         # User data for admin panel
│   ├── types/
│   │   └── index.ts            # TypeScript interfaces and types
│   ├── App.tsx                 # Root component
│   ├── CourseExplorer.tsx      # Main application component
│   ├── App.css                 # Additional styles (optional)
│   ├── index.css               # Tailwind directives and global styles
│   └── main.tsx                # Application entry point
├── index.html                   # HTML template
├── package.json                 # Dependencies and scripts
├── tsconfig.json                # TypeScript configuration
├── tailwind.config.js           # Tailwind CSS configuration
├── postcss.config.js            # PostCSS configuration
├── vite.config.ts               # Vite configuration
└── README.md                    # This file
```

---

## 📋 Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js** (version 16.x or higher)
- **npm** (version 8.x or higher) or **yarn**
- **Git** (for cloning the repository)

Check your versions:
```bash
node --version
npm --version
```

---

## 🚀 Installation

### 1. Clone the Repository

```bash
git clone <your-repository-url>
cd course-explorer
```

### 2. Install Dependencies

```bash
npm install
```

This will install all required dependencies including:
- React and React DOM
- TypeScript
- Vite
- Tailwind CSS
- Lucide React (icons)
- All development dependencies

### 3. Verify Installation

Ensure all dependencies are installed correctly:
```bash
npm list --depth=0
```

---

## 💻 Running the Application

### Development Mode

Start the development server with hot module replacement:

```bash
npm run dev
```

The application will be available at:
```
http://localhost:5173
```

The development server includes:
- ⚡ Lightning-fast hot module replacement (HMR)
- 🔄 Automatic page reload on file changes
- 🐛 Source maps for debugging
- 📝 TypeScript error reporting

### Development Features

- **Hot Reload:** Changes to code automatically reflect in the browser
- **Fast Refresh:** Preserves component state during updates
- **Error Overlay:** Displays build errors directly in the browser

---

## 🏗️ Building for Production

### Create Production Build

```bash
npm run build
```

This command:
1. Runs TypeScript compiler (`tsc`) for type checking
2. Bundles and optimizes the application using Vite
3. Generates minified CSS and JavaScript
4. Outputs files to the `dist/` directory

### Build Output

```
dist/
├── assets/
│   ├── index-[hash].js      # Bundled JavaScript
│   └── index-[hash].css     # Bundled CSS
└── index.html               # Entry HTML file
```

### Preview Production Build Locally

```bash
npm run preview
```

This serves the production build locally at `http://localhost:4173`

---

## 🌐 Deployment

### Deploying to Vercel

1. **Install Vercel CLI:**
   ```bash
   npm install -g vercel
   ```

2. **Deploy:**
   ```bash
   npm run build
   vercel --prod
   ```

3. **Or use Vercel Dashboard:**
   - Go to [vercel.com](https://vercel.com)
   - Import your Git repository
   - Vercel auto-detects Vite configuration
   - Click "Deploy"

### Deploying to Netlify

1. **Install Netlify CLI:**
   ```bash
   npm install -g netlify-cli
   ```

2. **Build and Deploy:**
   ```bash
   npm run build
   netlify deploy --prod --dir=dist
   ```

3. **Or use Netlify Dashboard:**
   - Go to [netlify.com](https://netlify.com)
   - Drag and drop the `dist` folder
   - Or connect your Git repository

### Environment Configuration

For deployment, ensure:
- Build command: `npm run build`
- Output directory: `dist`
- Node version: 16.x or higher

---

## 🎯 Features Implemented

### ✅ Core Requirements

| Feature | Status | Description |
|---------|--------|-------------|
| Course Explorer | ✅ Complete | Hierarchical navigation with Course → Topic → Subtopic |
| Markdown Rendering | ✅ Complete | Full markdown support with code blocks, headers, lists |
| Search/Filter | ✅ Complete | Real-time search across courses and topics |
| Breadcrumbs | ✅ Complete | Navigation breadcrumbs showing current location |
| Admin Dashboard | ✅ Complete | Read-only user management interface |
| Responsive Design | ✅ Complete | Mobile-first design with hamburger menu |
| Accessibility | ✅ Complete | ARIA labels, keyboard navigation, semantic HTML |

### ✅ Nice-to-Have Features

| Feature | Status | Description |
|---------|--------|-------------|
| Progress Tracking | ✅ Complete | Mark subtopics as complete with localStorage persistence |
| Progress Visualization | ✅ Complete | Progress bars at course and topic levels |
| Code Syntax Highlighting | ✅ Complete | Styled code blocks in markdown content |
| Markdown Extras | ✅ Complete | Blockquotes, inline code, emphasis, lists |

### 📊 Additional Enhancements

- **State Management:** Efficient React hooks implementation
- **Type Safety:** Complete TypeScript coverage with interfaces
- **Error Handling:** Try-catch blocks for localStorage operations
- **Performance:** Optimized re-renders and efficient filtering
- **UX Polish:** Loading states, empty states, hover effects

---

## 📖 Usage Guide

### For Students

1. **Browse Courses:**
   - Click on any course in the sidebar to expand topics
   - Click on a topic to view its subtopics

2. **Start Learning:**
   - Click on a subtopic to view its content
   - Read through the markdown-formatted lesson
   - Use breadcrumbs to navigate back

3. **Track Progress:**
   - Click "Mark Complete" button after finishing a subtopic
   - View your progress percentage on each course and topic
   - Progress is automatically saved

4. **Search Content:**
   - Use the search bar to filter courses by title
   - Search also filters by topic names

### For Admins

1. **View Users:**
   - Click the "Admin" tab in the sidebar
   - View all registered users in a table format
   - See user roles (Student, Instructor, Admin)

### Mobile Usage

1. **Navigation:**
   - Tap the hamburger menu (☰) to open sidebar
   - Tap outside sidebar to close it
   - All features work on touch devices

---

## 🔒 Type Safety

This project uses TypeScript with strict type checking. Key interfaces include:

### Core Types

```typescript
// User Interface
interface User {
  id: number;
  name: string;
  email: string;
  role: 'Student' | 'Instructor' | 'Admin';
}

// Course Structure
interface Course {
  id: number;
  title: string;
  subtitle: string;
  description: string;
  difficulty: 'BEGINNER' | 'INTERMEDIATE' | 'ADVANCED';
  topics: Topic[];
  // ... more fields
}

// Topic Structure
interface Topic {
  id: string;
  title: string;
  description: string;
  subtopics: Subtopic[];
  // ... more fields
}

// Subtopic Structure
interface Subtopic {
  id: string;
  title: string;
  content: string; // Markdown content
  orderIndex: number;
}
```

All types are defined in `src/types/index.ts` and imported throughout the application.

---

## 💾 Local Storage

The application uses browser localStorage to persist user progress:

### Stored Data

```typescript
// Storage Key: 'courseProgress'
{
  "s1": true,    // Subtopic ID: completion status
  "s2": false,
  "s3": true,
  // ... more subtopics
}
```

### Features

- **Automatic Save:** Progress saved immediately on change
- **Persistence:** Data survives browser refresh
- **Error Handling:** Graceful fallback if localStorage is unavailable
- **Privacy:** All data stored locally on user's device

### Clear Progress

To reset progress, open browser console and run:
```javascript
localStorage.removeItem('courseProgress');
```

---

## 🎨 Styling & Design

### Tailwind CSS

The project uses Tailwind CSS for styling with the following approach:

- **Utility-First:** Tailwind utility classes for rapid development
- **Responsive Design:** Mobile-first breakpoints (sm, md, lg, xl)
- **Custom Theme:** Configured in `tailwind.config.js`
- **No Custom CSS:** Minimal custom styles, everything in Tailwind

### Color Scheme

- **Primary:** Blue (bg-blue-600, text-blue-700)
- **Success:** Green (bg-green-500, text-green-700)
- **Neutral:** Gray scale (gray-50 to gray-900)
- **Background:** Light gray (bg-gray-50)

### Typography

- **Font Family:** System fonts for optimal performance
- **Font Sizes:** Responsive text sizing (text-sm to text-4xl)
- **Font Weights:** Semibold and bold for headings

---

## 🧪 Testing

### Manual Testing Checklist

- [ ] Course navigation (expand/collapse)
- [ ] Topic and subtopic selection
- [ ] Search functionality
- [ ] Progress tracking (mark complete/incomplete)
- [ ] LocalStorage persistence (refresh browser)
- [ ] Admin panel user list
- [ ] Mobile responsive design
- [ ] Breadcrumb navigation
- [ ] Keyboard navigation
- [ ] Empty states

### Browser Compatibility

Tested on:
- ✅ Chrome/Edge (latest)
- ✅ Firefox (latest)
- ✅ Safari (latest)
- ✅ Mobile browsers (iOS Safari, Chrome Mobile)

---

## 🐛 Known Issues

No known critical issues at this time.

### Future Enhancements

- [ ] User authentication
- [ ] Backend API integration
- [ ] Course creation interface
- [ ] Video content support
- [ ] Quiz functionality
- [ ] Certificate generation
- [ ] Dark mode support

---

## 📝 Scripts Reference

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build |
| `npm run lint` | Run ESLint |

---

## 🤝 Contributing

Contributions are welcome! Please follow these steps:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

### Code Style

- Use TypeScript for all new files
- Follow existing code formatting
- Add types for all props and state
- Write meaningful commit messages
- Test on multiple browsers before submitting

---



## 👨‍💻 Author

**Your Name**
- GitHub: [@abhishekujale](#)
- Email: abhishekdujale@gmail.com
- Portfolio: [https://abhishekujale.vercel.app](#)

---

## 🙏 Acknowledgments

- **React Team** for the amazing framework
- **Tailwind CSS** for the utility-first CSS framework
- **Lucide** for beautiful icons
- **Vite** for lightning-fast build tool
- **TypeScript** for type safety

---

## 📞 Support

If you have any questions or run into issues:

1. Check the [Issues](../../issues) page
2. Create a new issue with detailed information
3. Reach out via email

---

## 🎉 Project Status

**Status:** ✅ Complete and Production Ready

This project successfully implements all required features and nice-to-have features from the assignment specification.

---

**Built with ❤️ using React, TypeScript, and Tailwind CSS**
