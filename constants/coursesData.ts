export const COURSES_DATA = [
    {
        id: 1,
        title: "Full Stack Web Development Bootcamp",
        subtitle: "Master frontend and backend development",
        description: "A complete bootcamp covering HTML, CSS, JavaScript, React, Node.js, databases, and deployment.",
        difficulty: "INTERMEDIATE",
        learningObjectives: [
            "Build responsive websites with HTML and CSS",
            "Create interactive web applications with JavaScript",
            "Develop modern frontends with React",
            "Build RESTful APIs with Node.js and Express"
        ],
        authorId: 1,
        topics: [
            {
                id: 't1',
                title: "Frontend Fundamentals",
                description: "Learn the basics of HTML, CSS, and responsive design",
                orderIndex: 1,
                subtopics: [
                    {
                        id: 's1',
                        title: "HTML Basics",
                        content: "# HTML Basics\n\nIntroduction to **HTML5 tags**, semantic markup, and document structure.\n\n## Key Concepts\n\n- Semantic elements (`<header>`, `<nav>`, `<main>`, `<footer>`)\n- Forms and input types\n- Accessibility attributes\n\n```html\n<article>\n  <h1>Welcome to HTML5</h1>\n  <p>Creating structured content.</p>\n</article>\n```",
                        orderIndex: 1
                    },
                    {
                        id: 's2',
                        title: "CSS Styling",
                        content: "# CSS Styling\n\nMaster CSS selectors, box model, **flexbox**, and **grid**.\n\n## Box Model\n\nEvery element has:\n- Content\n- Padding\n- Border\n- Margin\n\n> Tip: Use `box-sizing: border-box` for easier sizing calculations.",
                        orderIndex: 2
                    },
                    {
                        id: 's3',
                        title: "Responsive Design",
                        content: "# Responsive Design\n\nLearn media queries and mobile-first design.\n\n## Mobile-First Approach\n\n```css\n/* Base styles for mobile */\n.container { padding: 1rem; }\n\n/* Tablet and up */\n@media (min-width: 768px) {\n  .container { padding: 2rem; }\n}\n```",
                        orderIndex: 3
                    }
                ]
            },
            {
                id: 't2',
                title: "JavaScript Essentials",
                description: "Master JavaScript fundamentals and modern ES6+ features",
                orderIndex: 2,
                subtopics: [
                    {
                        id: 's4',
                        title: "Variables and Data Types",
                        content: "# Variables and Data Types\n\nUnderstand JavaScript data types and variable declarations.\n\n## Variable Keywords\n\n- `let`: Block-scoped, reassignable\n- `const`: Block-scoped, constant reference\n- `var`: Function-scoped (avoid in modern JS)\n\n```javascript\nconst name = 'Alice';\nlet age = 25;\nage = 26; // OK\n```",
                        orderIndex: 1
                    },
                    {
                        id: 's5',
                        title: "Functions and Scope",
                        content: "# Functions and Scope\n\nLearn function declarations, expressions, and **arrow functions**.\n\n## Arrow Functions\n\n```javascript\n// Traditional function\nfunction add(a, b) {\n  return a + b;\n}\n\n// Arrow function\nconst add = (a, b) => a + b;\n```\n\n> Arrow functions inherit `this` from their enclosing scope.",
                        orderIndex: 2
                    },
                    {
                        id: 's6',
                        title: "Async JavaScript",
                        content: "# Async JavaScript\n\nMaster **promises** and **async/await** patterns.\n\n## Async/Await Example\n\n```javascript\nasync function fetchUser(id) {\n  try {\n    const response = await fetch(`/api/users/${id}`);\n    const data = await response.json();\n    return data;\n  } catch (error) {\n    console.error('Error:', error);\n  }\n}\n```",
                        orderIndex: 3
                    }
                ]
            },
            {
                id: 't3',
                title: "React Development",
                description: "Build modern web applications with React",
                orderIndex: 3,
                subtopics: [
                    {
                        id: 's7',
                        title: "React Components",
                        content: "# React Components\n\nLearn **functional components** and JSX syntax.\n\n## Component Example\n\n```jsx\nfunction Greeting({ name }) {\n  return (\n    <div className=\"greeting\">\n      <h1>Hello, {name}!</h1>\n    </div>\n  );\n}\n```\n\n### Props\n\nComponents receive data via props (properties).",
                        orderIndex: 1
                    },
                    {
                        id: 's8',
                        title: "State Management",
                        content: "# State Management\n\nMaster `useState` and `useEffect` hooks.\n\n## useState Example\n\n```jsx\nimport { useState } from 'react';\n\nfunction Counter() {\n  const [count, setCount] = useState(0);\n  \n  return (\n    <button onClick={() => setCount(count + 1)}>\n      Clicks: {count}\n    </button>\n  );\n}\n```",
                        orderIndex: 2
                    }
                ]
            }
        ]
    },
    {
        id: 2,
        title: "Data Science with Python",
        subtitle: "Analytics and Machine Learning",
        description: "Learn Python programming, data analysis with pandas, and machine learning fundamentals.",
        difficulty: "BEGINNER",
        learningObjectives: [
            "Write Python programs",
            "Analyze data with pandas",
            "Create visualizations",
            "Build ML models"
        ],
        authorId: 2,
        topics: [
            {
                id: 't4',
                title: "Python Basics",
                description: "Introduction to Python programming",
                orderIndex: 1,
                subtopics: [
                    {
                        id: 's9',
                        title: "Getting Started",
                        content: "# Python Basics\n\nPython is a versatile programming language.\n\n```python\n# Hello World\nprint('Hello, Python!')\n\n# Variables\nname = 'Alice'\nage = 30\n```",
                        orderIndex: 1
                    }
                ]
            }
        ]
    }
];