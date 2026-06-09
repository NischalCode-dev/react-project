const employees = [
  {
    id: 1,
    firstName: "Kushal",
    email: "kushal.kafle@gmail.com",
    password: "123",

    taskNumbers: {
      active: 2,
      newTask: 2,
      completed: 2,
      failed: 1,
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Build Login Page",
        taskDescription: "Create responsive login page using React and Tailwind CSS.",
        taskDate: "2026-06-07",
        category: "Frontend",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Fix Navbar Bug",
        taskDescription: "Resolve mobile navigation menu issue.",
        taskDate: "2026-06-04",
        category: "Bug Fix",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "API Integration",
        taskDescription: "Connect login form with backend API.",
        taskDate: "2026-06-02",
        category: "Backend",
      },
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Prepare Demo",
        taskDescription: "Create a working product demo for stakeholders.",
        taskDate: "2026-06-12",
        category: "Presentation",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Optimize Images",
        taskDescription: "Compress and optimize image assets for faster load times.",
        taskDate: "2026-06-05",
        category: "Performance",
      },
    ],
  },

  {
    id: 2,
    firstName: "Sujan",
    email: "sujan.shrestha@gmail.com",
    password: "123",

    taskNumbers: {
      active: 1,
      newTask: 4,
      completed: 2,
      failed: 1,
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Design Dashboard",
        taskDescription: "Create dashboard wireframe and UI design.",
        taskDate: "2026-06-08",
        category: "Design",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Create Icons",
        taskDescription: "Design custom SVG icons for application.",
        taskDate: "2026-06-05",
        category: "Design",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "User Testing",
        taskDescription: "Conduct user testing session and collect feedback.",
        taskDate: "2026-06-01",
        category: "Research",
      },
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Implement Search",
        taskDescription: "Add search functionality to the task list.",
        taskDate: "2026-06-13",
        category: "Feature",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Fix CSS Layout",
        taskDescription: "Correct layout issues for smaller screens.",
        taskDate: "2026-06-06",
        category: "Frontend",
      },
    ],
  },

  {
    id: 3,
    firstName: "Bibek",
    email: "bibek.adhikari@gmail.com",
    password: "123",

    taskNumbers: {
      active: 2,
      newTask: 0,
      completed: 4,
      failed: 1,
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Database Setup",
        taskDescription: "Configure MongoDB database and collections.",
        taskDate: "2026-06-09",
        category: "Database",
      },
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Optimize Queries",
        taskDescription: "Improve database query performance.",
        taskDate: "2026-06-10",
        category: "Database",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Create Models",
        taskDescription: "Create user and task schemas.",
        taskDate: "2026-06-06",
        category: "Backend",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Deploy Server",
        taskDescription: "Deploy backend server to production.",
        taskDate: "2026-06-03",
        category: "DevOps",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Security Patch",
        taskDescription: "Apply a critical server security patch.",
        taskDate: "2026-06-04",
        category: "Security",
      },
    ],
  },

  {
    id: 4,
    firstName: "Pratiksha",
    email: "pratiksha.poudel@gmail.com",
    password: "123",

    taskNumbers: {
      active: 3,
      newTask: 2,
      completed: 0,
      failed: 1,
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Write Documentation",
        taskDescription: "Prepare project setup and API documentation.",
        taskDate: "2026-06-10",
        category: "Documentation",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Review Code",
        taskDescription: "Review pull requests from team members.",
        taskDate: "2026-06-05",
        category: "Code Review",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Security Audit",
        taskDescription: "Perform basic application security checks.",
        taskDate: "2026-06-02",
        category: "Security",
      },
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Organize Sprint",
        taskDescription: "Plan the next development sprint tasks.",
        taskDate: "2026-06-11",
        category: "Planning",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Fix Form Validation",
        taskDescription: "Resolve form validation issues in the UI.",
        taskDate: "2026-06-07",
        category: "Frontend",
      },
    ],
  },

  {
    id: 5,
    firstName: "Aayush",
    email: "aayush.karki@gmail.com",
    password: "123",

    taskNumbers: {
      active: 4,
      newTask: 2,
      completed: 6,
      failed: 0,
    },

    tasks: [
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Create Reports",
        taskDescription: "Generate monthly analytics reports.",
        taskDate: "2026-06-11",
        category: "Analytics",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Data Cleanup",
        taskDescription: "Remove duplicate records from database.",
        taskDate: "2026-06-07",
        category: "Database",
      },
      {
        active: false,
        newTask: false,
        completed: false,
        failed: true,
        taskTitle: "Performance Testing",
        taskDescription: "Run load tests on application APIs.",
        taskDate: "2026-06-03",
        category: "Testing",
      },
      {
        active: true,
        newTask: true,
        completed: false,
        failed: false,
        taskTitle: "Prepare Presentation",
        taskDescription: "Prepare slides for the upcoming product review.",
        taskDate: "2026-06-12",
        category: "Presentation",
      },
      {
        active: false,
        newTask: false,
        completed: true,
        failed: false,
        taskTitle: "Update Roadmap",
        taskDescription: "Refresh the product roadmap with new milestones.",
        taskDate: "2026-06-08",
        category: "Planning",
      },
    ],
  },
];

const admin = [
    {
        id: 1,
        firstName: "Nischal",
        email: "admin@example.com",
        password: "123"
    }
];

export const SetLocalStorage = () =>
{
    localStorage.setItem('employees', JSON.stringify(employees));
    localStorage.setItem('admin', JSON.stringify(admin));
}

export const GetLocalStorage = () =>
{
    const employees = JSON.parse(localStorage.getItem('employees')) || [];
    const admin = JSON.parse(localStorage.getItem('admin')) || [];
    return { employees, admin };
    
}