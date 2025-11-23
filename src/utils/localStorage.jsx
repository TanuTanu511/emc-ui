
const employees = [
  {
    "id": 1,
    "firstname": "Aarav",
    "email": "aarav@example.com",
    "password": "123",
    "taskCount": {
      "activeTasks": 1,
      "newTasks": 3,
      "completedTasks": 2,
      "failedTasks": 0
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "title": "Prepare Daily Report",
        "description": "Create and submit the daily performance report.",
        "date": "2025-11-16",
        "category": "Reporting"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "title": "Update Client Data",
        "description": "Update client contact details in the CRM system.",
        "date": "2025-11-10",
        "category": "Data Entry"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "title": "Fix Server Bug",
        "description": "Resolve the reported issue in the user authentication module.",
        "date": "2025-11-14",
        "category": "Development"
      }
    ]
  },
  {
    "id": 2,
    "firstname": "Rohan",
    "email": "rohan@example.com",
    "password": "123",
    "taskCount": {
      "activeTasks": 0,
      "newTasks": 2,
      "completedTasks": 1,
      "failedTasks": 1
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "title": "Design Homepage UI",
        "description": "Create a new UI layout for the homepage.",
        "date": "2025-11-16",
        "category": "Design"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "title": "Make Presentation Slides",
        "description": "Prepare slides for the weekly project meeting.",
        "date": "2025-11-12",
        "category": "Management"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "title": "API Integration",
        "description": "Integrate new payment API for checkout.",
        "date": "2025-11-09",
        "category": "Development"
      }
    ]
  },
  {
    "id": 3,
    "firstname": "Priya",
    "email": "priya@example.com",
    "password": "123",
    "taskCount": {
      "activeTasks": 2,
      "newTasks": 3,
      "completedTasks": 0,
      "failedTasks": 1
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "title": "Write Blog Post",
        "description": "Write a blog post about new product updates.",
        "date": "2025-11-16",
        "category": "Content"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "title": "SEO Optimization",
        "description": "Optimize landing page keywords and meta tags.",
        "date": "2025-11-11",
        "category": "Marketing"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "title": "Email Campaign",
        "description": "Run email marketing campaign for new product launch.",
        "date": "2025-11-13",
        "category": "Marketing"
      }
    ]
  },
  {
    "id": 4,
    "firstname": "Neha",
    "email": "neha@example.com",
    "password": "123",
    "taskCount": {
      "activeTasks": 1,
      "newTasks": 3,
      "completedTasks": 1,
      "failedTasks": 2
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "title": "Database Backup",
        "description": "Perform scheduled database backup and validation.",
        "date": "2025-11-16",
        "category": "Database"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "title": "User Account Cleanup",
        "description": "Remove inactive accounts older than 1 year.",
        "date": "2025-11-08",
        "category": "Maintenance"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "title": "Optimize SQL Queries",
        "description": "Improve performance for slow API calls.",
        "date": "2025-11-14",
        "category": "Database"
      }
    ]
  },
  {
    "id": 5,
    "firstname": "Kabir",
    "email": "kabir@example.com",
    "password": "123",
    "taskCount": {
      "activeTasks": 1,
      "newTasks": 4,
      "completedTasks": 2,
      "failedTasks": 1
    },
    "tasks": [
      {
        "active": true,
        "newTask": true,
        "completed": false,
        "failed": false,
        "title": "Client Meeting",
        "description": "Attend meeting with the client to discuss updates.",
        "date": "2025-11-16",
        "category": "Meetings"
      },
      {
        "active": false,
        "newTask": false,
        "completed": true,
        "failed": false,
        "title": "Prepare Invoice",
        "description": "Generate monthly invoice for services.",
        "date": "2025-11-10",
        "category": "Finance"
      },
      {
        "active": false,
        "newTask": false,
        "completed": false,
        "failed": true,
        "title": "Follow Up Calls",
        "description": "Call pending customers for service renewal.",
        "date": "2025-11-13",
        "category": "Support"
      }
    ]
  }
];

const admin = [
  {
    "admin": {
      "id": 1,
      "email": "manish@gmail.com",
      "password": "123",
      "role" : "admin"
    }
  }
];

export const setLocalStorage = () => {
    localStorage.setItem("employee" , JSON.stringify(employees));
    localStorage.setItem("admin" , JSON.stringify(admin));
}

export const getLocalStorage = () => {
    const employee = JSON.parse(localStorage.getItem("employee"));
    const admin = JSON.parse(localStorage.getItem("admin"));

    return {employee , admin};
}