const employees = [
  {
    id: 1,
    name: "Amit",
    email: "employee1@example.com",
    password: "123",
    taskCounts: {
      active: 2,
      newtask: 1,
      completed: 1,
      failed: 1,
    },
    tasks: [
      {
        taskTitle: "Design Homepage UI",
        taskDescription:
          "Create a responsive homepage layout with Tailwind CSS.",
        taskDate: "2025-08-15",
        category: "Design",
        active: true,
        newtask: true,
        completed: false,
      },
      {
        taskTitle: "Fix Navbar Bug",
        taskDescription: "Resolve the navigation menu issue on mobile view.",
        taskDate: "2025-08-16",
        category: "Development",
        active: true,
        newtask: false,
        completed: false,
      },
      {
        taskTitle: "Prepare Client Presentation",
        taskDescription:
          "Make a presentation covering project progress and features.",
        taskDate: "2025-08-20",
        category: "Management",
        active: false,
        newtask: false,
        completed: true,
      },
      {
        taskTitle: "Integrate Payment Gateway",
        taskDescription: "Add Razorpay integration to checkout flow.",
        taskDate: "2025-08-12",
        category: "Development",
        active: false,
        newtask: false,
        completed: false,
        failed: true,
      },
    ],
  },
  {
    id: 2,
    name: "Priya",
    email: "employee2@example.com",
    password: "123",
    taskCounts: {
      active: 2,
      newtask: 2,
      completed: 1,
      failed: 1,
    },
    tasks: [
      {
        taskTitle: "Test API Endpoints",
        taskDescription: "Check all CRUD operations for user management API.",
        taskDate: "2025-08-18",
        category: "Testing",
        active: true,
        newtask: true,
        completed: false,
      },
      {
        taskTitle: "Write Unit Tests",
        taskDescription: "Add Jest unit tests for authentication module.",
        taskDate: "2025-08-19",
        category: "Development",
        active: false,
        newtask: false,
        completed: true,
      },
      {
        taskTitle: "Optimize Database Queries",
        taskDescription: "Improve MongoDB aggregation performance.",
        taskDate: "2025-08-21",
        category: "Backend",
        active: true,
        newtask: false,
        completed: false,
      },
      {
        taskTitle: "Update API Documentation",
        taskDescription: "Revise Swagger docs with latest changes.",
        taskDate: "2025-08-22",
        category: "Documentation",
        active: false,
        newtask: true,
        completed: false,
      },
      {
        taskTitle: "Refactor Legacy Code",
        taskDescription:
          "Improve readability and remove unused functions in backend.",
        taskDate: "2025-08-10",
        category: "Development",
        active: false,
        newtask: false,
        completed: false,
        failed: true,
      },
    ],
  },
  {
    id: 3,
    name: "Rohan",
    email: "employee3@example.com",
    password: "123",
    taskCounts: {
      active: 2,
      newtask: 1,
      completed: 1,
      failed: 0,
    },
    tasks: [
      {
        taskTitle: "Set Up CI/CD Pipeline",
        taskDescription: "Configure GitHub Actions for automated deployment.",
        taskDate: "2025-08-16",
        category: "DevOps",
        active: true,
        newtask: true,
        completed: false,
      },
      {
        taskTitle: "Security Audit",
        taskDescription: "Perform vulnerability scanning on backend services.",
        taskDate: "2025-08-20",
        category: "Security",
        active: false,
        newtask: false,
        completed: true,
      },
      {
        taskTitle: "Migrate Database",
        taskDescription: "Move data from staging to production DB.",
        taskDate: "2025-08-23",
        category: "Backend",
        active: true,
        newtask: false,
        completed: false,
      },
    ],
  },
  {
    id: 4,
    name: "Neha",
    email: "employee4@example.com",
    password: "123",
    taskCounts: {
      active: 3,
      newtask: 2,
      completed: 1,
      failed: 1,
    },
    tasks: [
      {
        taskTitle: "Create Marketing Banner",
        taskDescription: "Design promotional graphics for social media.",
        taskDate: "2025-08-14",
        category: "Marketing",
        active: true,
        newtask: true,
        completed: false,
      },
      {
        taskTitle: "Update Blog Content",
        taskDescription: "Publish new article about latest features.",
        taskDate: "2025-08-19",
        category: "Content",
        active: false,
        newtask: false,
        completed: true,
      },
      {
        taskTitle: "Design Landing Page",
        taskDescription: "Redesign landing page for better conversions.",
        taskDate: "2025-08-21",
        category: "Design",
        active: true,
        newtask: false,
        completed: false,
      },
      {
        taskTitle: "SEO Optimization",
        taskDescription: "Improve keyword ranking and site speed.",
        taskDate: "2025-08-24",
        category: "SEO",
        active: false,
        newtask: true,
        completed: false,
      },
      {
        taskTitle: "Email Newsletter",
        taskDescription: "Prepare and send August newsletter.",
        taskDate: "2025-08-25",
        category: "Marketing",
        active: true,
        newtask: false,
        completed: false,
      },
      {
        taskTitle: "Run A/B Testing Campaign",
        taskDescription:
          "Test two different landing page designs for performance.",
        taskDate: "2025-08-11",
        category: "Marketing",
        active: false,
        newtask: false,
        completed: false,
        failed: true,
      },
    ],
  },
  {
    id: 5,
    name: "Arjun",
    email: "employee5@example.com",
    password: "123",
    taskCounts: {
      active: 2,
      newtask: 1,
      completed: 1,
      failed: 0,
    },
    tasks: [
      {
        taskTitle: "Customer Feedback Analysis",
        taskDescription: "Compile and analyze feedback from last campaign.",
        taskDate: "2025-08-15",
        category: "Research",
        active: true,
        newtask: true,
        completed: false,
      },
      {
        taskTitle: "Prepare Sales Report",
        taskDescription: "Create a report on Q3 sales numbers.",
        taskDate: "2025-08-18",
        category: "Sales",
        active: false,
        newtask: false,
        completed: true,
      },
      {
        taskTitle: "Update CRM Records",
        taskDescription: "Ensure all client details are up-to-date in CRM.",
        taskDate: "2025-08-20",
        category: "Admin",
        active: true,
        newtask: false,
        completed: false,
      },
    ]
  },
];

const admin = [
  {
    id: 1,
    name: "Vikram",
    email: "admin@example.com",
    password: "123",
  },
];

export const setLocalStorage = () => {
  localStorage.setItem("employees", JSON.stringify(employees));
  localStorage.setItem("admin", JSON.stringify(admin));
};

export const getLocalStorage = () => {
  const employees = JSON.parse(localStorage.getItem("employees"));
  const admin = JSON.parse(localStorage.getItem("admin"));
  return { employees, admin };
};
