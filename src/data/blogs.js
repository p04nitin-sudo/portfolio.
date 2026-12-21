
export const blogs = [
  {
    id: 1,
    slug: "getting-started-with-react",
    title: "Getting Started with React",
    category: "React",
    tags: ["React", "JavaScript", "Frontend"],
    date: "2026-12-10",
    readTime: "5 min read",
    featured: true,
    image: "https://images.unsplash.com/photo-1633356122544-f134324a6cee?w=1000",
    excerpt:
      "Learn the fundamentals of React, components, props, state and how to build interactive user interfaces.",
    content: [
      {
        heading: "Introduction to React",
        text: "React is a JavaScript library used to build interactive user interfaces. It helps developers create reusable UI components."
      },
      {
        heading: "Understanding Components",
        text: "Components are independent and reusable parts of a user interface. You can create components for Navbar, Footer, Cards and other UI elements."
      },
      {
        heading: "Understanding Props and State",
        text: "Props are used to pass data between components. State is used to manage data that can change over time."
      },
      {
        heading: "Conclusion",
        text: "React makes frontend development easier through reusable components and a structured approach to building applications."
      }
    ]
  },

  {
    id: 2,
    slug: "nodejs-for-beginners",
    title: "Node.js for Beginners",
    category: "Backend",
    tags: ["Node.js", "JavaScript", "Backend"],
    date: "2026-12-08",
    readTime: "6 min read",
    featured: false,
    image: "https://images.unsplash.com/photo-1627398242454-45a1465c2479?w=1000",
    excerpt:
      "Understand Node.js, its working process and how JavaScript can be used for backend development.",
    content: [
      {
        heading: "What is Node.js?",
        text: "Node.js is a JavaScript runtime environment that allows developers to execute JavaScript outside the browser."
      },
      {
        heading: "Why Use Node.js?",
        text: "Node.js is useful for building APIs, backend services and real-time applications."
      },
      {
        heading: "Getting Started",
        text: "You can start a Node.js project using npm init and create your first JavaScript server."
      },
      {
        heading: "Conclusion",
        text: "Node.js allows JavaScript developers to work on both frontend and backend development."
      }
    ]
  },

  {
    id: 3,
    slug: "mongodb-basics",
    title: "MongoDB Basics Explained",
    category: "Database",
    tags: ["MongoDB", "Database", "MERN"],
    date: "2026-12-05",
    readTime: "4 min read",
    featured: false,
    image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=1000",
    excerpt:
      "Explore MongoDB fundamentals, collections, documents and basic database operations.",
    content: [
      {
        heading: "What is MongoDB?",
        text: "MongoDB is a NoSQL database that stores data in flexible document-based structures."
      },
      {
        heading: "Collections and Documents",
        text: "A collection contains multiple documents. Each document stores information in a JSON-like format called BSON."
      },
      {
        heading: "Basic Operations",
        text: "MongoDB supports CRUD operations: Create, Read, Update and Delete."
      },
      {
        heading: "Conclusion",
        text: "MongoDB is commonly used in MERN stack applications for storing application data."
      }
    ]
  },

  {
    id: 4,
    slug: "git-and-github-guide",
    title: "Git and GitHub Complete Guide",
    category: "Tools",
    tags: ["Git", "GitHub", "Development"],
    date: "2026-12-02",
    readTime: "7 min read",
    featured: false,
    image: "https://images.unsplash.com/photo-1618401471353-b98afee0b2eb?w=1000",
    excerpt:
      "Learn how Git and GitHub help developers manage code and collaborate on projects.",
    content: [
      {
        heading: "What is Git?",
        text: "Git is a version control system that tracks changes in your project files."
      },
      {
        heading: "What is GitHub?",
        text: "GitHub is an online platform where developers can host Git repositories and collaborate."
      },
      {
        heading: "Important Commands",
        text: "Some commonly used commands are git init, git add, git commit, git push, git pull and git clone."
      },
      {
        heading: "Conclusion",
        text: "Git and GitHub are important tools for managing projects and working with development teams."
      }
    ]
  },

  {
    id: 5,
    slug: "css-flexbox-guide",
    title: "CSS Flexbox Made Easy",
    category: "CSS",
    tags: ["CSS", "Frontend", "Web Design"],
    date: "2026-11-28",
    readTime: "5 min read",
    featured: false,
    image: "https://images.unsplash.com/photo-1507721999472-8ed4421c4af2?w=1000",
    excerpt:
      "Understand CSS Flexbox and learn how to create responsive layouts with simple examples.",
    content: [
      {
        heading: "Introduction to Flexbox",
        text: "Flexbox is a CSS layout system used to arrange elements inside a container."
      },
      {
        heading: "Main Properties",
        text: "Important properties include display, flex-direction, justify-content, align-items and flex-wrap."
      },
      {
        heading: "Responsive Layouts",
        text: "Flexbox helps create flexible layouts that adapt to different screen sizes."
      },
      {
        heading: "Conclusion",
        text: "Flexbox is a useful tool for creating modern and responsive website layouts."
      }
    ]
  },

  {
    id: 6,
    slug: "expressjs-api-development",
    title: "Building APIs with Express.js",
    category: "Backend",
    tags: ["Express.js", "Node.js", "API"],
    date: "2026-11-24",
    readTime: "6 min read",
    featured: false,
    image: "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1000",
    excerpt:
      "Learn how Express.js simplifies backend development and helps create REST APIs.",
    content: [
      {
        heading: "What is Express.js?",
        text: "Express.js is a lightweight web framework for Node.js used to build web applications and APIs."
      },
      {
        heading: "Creating a Server",
        text: "Express provides methods such as app.get, app.post, app.put and app.delete to handle HTTP requests."
      },
      {
        heading: "Middleware",
        text: "Middleware functions can process requests, access response objects and pass control to the next function."
      },
      {
        heading: "Conclusion",
        text: "Express.js makes it easier to organize backend routes and build REST APIs."
      }
    ]
  }
];

export const categories = [
  "All",
  "React",
  "Backend",
  "Database",
  "Tools",
  "CSS"
];
