// All portfolio content lives here. Edit this file to personalise the site.
export const profile = {
  name: "Shalini Jha",
  role: "Java Full-Stack Developer",
  tagline:  "Building responsive web applications with Java, Spring Boot, React and MySQL.",
  email: "imshalinijha@gmail.com",
  location: "Thane west, Maharashtra, India",
  github: "https://github.com/shalini0398-star",
  linkedin: "https://www.linkedin.com/in/shalinijha",
  about:  [
    "I am a B.Sc. Information Technology graduate and aspiring Java Full Stack Developer. I enjoy building web applications and solving programming problems.",

    "My technical interests include Java, Spring Boot, React, JavaScript and MySQL. I have worked on academic and personal projects involving frontend development, backend APIs and database-driven applications."
  ],
  facts: [
    { label: "Projects", value: "5" },
    { label: "Degree", value: "B.Sc.IT" },
    { label: "Focus", value: "Full Stack" },
  ],
};

export const projects = [
  {
    title: "Online Pharmacy Website",
    image: "images/medicine-8287535_1280.jpg",
    tags: ["React", "Java", "Spring Boot", "MySQL"],
    description:
      "A full-stack pharmacy application with medicine browsing, user authentication and product details. Checkout and payment integration are part of the ongoing development.",
    demo: "",
    code: ""
  },
  {
    title: "IMDb Movie Search App",
    image: "images/imdbsearch.jpg",
    tags: ["React", "JavaScript", "CSS"],
    description:
      "A movie search application that allows users to search for movies and view detailed movie information.",
    demo: "",
    code: ""
  },
  {
    title: "Student Result Analysis System",
    image: "images/studentanalysis.jpeg",
    tags: ["Java"],
    description:
      "An academic Java project focused on managing and analysing student result information.",
    demo: "",
    code: ""
  },
  {
    title: "To-Do List Application",
    image: "images/finished-todo-list.png",
    tags: ["HTML", "CSS", "JavaScript"],
    description:
      "A simple task management application for adding and managing everyday tasks.",
    demo: "",
    code: ""
  },
  {
    title: "SIP Calculator",
    image: "images/sipcalculator.png",
    tags: ["HTML", "CSS", "JavaScript"],
    description:
      "A web-based calculator that estimates potential returns from monthly SIP investments.",
    demo: "",
    code: ""
  }
];
export const skills = [
  {
    group: "Programming",
    items: [
      { name: "Java", level: 70 },
      { name: "JavaScript", level: 70 }
    ]
  },
  {
    group: "Frontend",
    items: [
      { name: "HTML5", level: 80 },
      { name: "CSS3", level: 75 },
      { name: "React", level: 70 }
    ]
  },
  {
    group: "Backend",
    items: [
      { name: "Spring Boot", level: 65 },
      { name: "REST APIs", level: 65 }
    ]
  },
  {
    group: "Database & Tools",
    items: [
      { name: "MySQL", level: 65 },
      { name: "Git & GitHub", level: 70 },
      { name: "Postman", level: 65 }
    ]
  }
];
export const resume = {
  file: "resume.pdf",
  experience: [],
  education: [
    {
      title: "B.Sc. Information Technology",
      place: "Gyanodaya B.Sc. I.T. College, University of Mumbai",
      period: "2022 - 2025"
    }
  ]
};
