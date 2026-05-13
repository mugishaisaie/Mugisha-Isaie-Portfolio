export const portfolioData = {
  hero: {
    name: "Mugisha Isaie",
    titles: ["Web Developer", "Instructor", "MITECH HUB Founder"],
    description: "I build modern web applications and teach others how to do the same. Passionate about creating premium, user-centric digital experiences.",
    cvLink: "/resume.pdf"
  },
  about: {
    bio: "I am a full-stack web developer and the founder of MITECH HUB. With a strong foundation in both frontend and backend technologies, I specialize in building scalable web applications. Additionally, I am passionate about education, having instructed over 500 students through my web development courses.",
    location: "Kigali, Rwanda",
    education: "Tunga College",
    company: "MITECH HUB"
  },
  skills: [
    { name: "HTML5", category: "Frontend", level: 95 },
    { name: "CSS3", category: "Frontend", level: 90 },
    { name: "JavaScript", category: "Frontend", level: 88 },
    { name: "React", category: "Frontend", level: 82 },
    { name: "Tailwind CSS", category: "Frontend", level: 85 },
    { name: "Node.js", category: "Backend", level: 80 },
    { name: "MongoDB", category: "Backend", level: 75 },
    { name: "MySQL", category: "Backend", level: 72 },
    { name: "PHP", category: "Backend", level: 70 },
    { name: "Python", category: "Languages", level: 60 },
    { name: "C", category: "Languages", level: 55 }
  ],
  projects: [
    {
      id: 1,
      title: "MITECH HUB Platform",
      description: "A comprehensive learning management system for web development courses.",
      longDescription: "MITECH HUB is a full-stack learning management system built from the ground up to handle course delivery, student progress tracking, and secure payment processing. It features a custom video player, automated quizzes, and a real-time dashboard for instructors to monitor student engagement.",
      image: "/images/mitech-hub.png",
      tags: ["React", "Node.js", "MongoDB", "Express"],
      category: "Web Apps",
      liveUrl: "https://www.mitechhubhq.com/",
      githubUrl: "#",
      featured: true
    },
    {
      id: 2,
      title: "Ambara Store",
      description: "Premium e-commerce platform for Rwandan fashion trends.",
      longDescription: "Ambara Store is a modern e-commerce application tailored for fashion retail. It includes advanced filtering, a seamless shopping cart experience, and a beautifully designed storefront that highlights premium clothing.",
      image: "/images/ambara-store.png",
      tags: ["React", "Tailwind CSS", "Vite"],
      category: "Web Apps",
      liveUrl: "https://ambara-store.vercel.app/",
      githubUrl: "#",
      featured: true
    },
    {
      id: 3,
      title: "Electrohub",
      description: "Digital storefront for premium electronics and gadgets.",
      longDescription: "Electrohub is an electronics marketplace featuring high-performance smartphones, laptops, and audio gear. The UI is designed with a dark, premium aesthetic to appeal to tech enthusiasts, ensuring a high-converting user experience.",
      image: "/images/electrohub.png",
      tags: ["React", "Framer Motion", "Tailwind CSS"],
      category: "Web Apps",
      liveUrl: "https://electrohubs.vercel.app/",
      githubUrl: "#",
      featured: false
    },
    {
      id: 4,
      title: "Inkweto",
      description: "Authentic footwear e-commerce platform with elegant design.",
      longDescription: "Inkweto provides a seamless shopping experience for premium footwear. It features clean product displays, quick view options, and a highly optimized responsive layout to ensure customers can shop comfortably on any device.",
      image: "/images/inkweto.png",
      tags: ["React", "Tailwind CSS"],
      category: "Web Apps",
      liveUrl: "https://inkweto.vercel.app/",
      githubUrl: "#",
      featured: false
    }
  ],
  services: [
    {
      id: 1,
      title: "Web & App Development",
      description: "Modern, fast, responsive applications tailored to your business needs.",
      icon: "Code"
    },
    {
      id: 2,
      title: "Web Development Instruction",
      description: "Step-by-step courses for beginners to advanced developers.",
      icon: "GraduationCap"
    },
    {
      id: 3,
      title: "Mentorship & Consulting",
      description: "Career guidance, code reviews, and technical consulting.",
      icon: "Users"
    }
  ],
  stats: [
    { label: "Projects Completed", value: 50 },
    { label: "Happy Students", value: 500 },
    { label: "Digital Products", value: 100 },
    { label: "Average Rating", value: 4.8, suffix: "★" }
  ],
  testimonials: [
    {
      id: 1,
      name: "Alex M.",
      role: "Startup Founder",
      text: "Isaie delivered an exceptional web application for our startup. His attention to detail and modern design sensibilities are unmatched.",
      rating: 5
    },
    {
      id: 2,
      name: "Sarah K.",
      role: "Student",
      text: "The web development course at MITECH HUB changed my career. Isaie is a fantastic instructor who makes complex topics easy to understand.",
      rating: 5
    }
  ],
  faq: [
    {
      id: 1,
      question: "What technologies do you specialize in?",
      answer: "I specialize in modern full-stack web development. My primary stack includes React, Tailwind CSS, Node.js, and MongoDB. However, I am also proficient in PHP, MySQL, and Python, allowing me to adapt to various project requirements."
    },
    {
      id: 2,
      question: "Are you available for freelance work?",
      answer: "Yes, I am currently open to taking on freelance projects and consulting roles. If you have a project in mind, please reach out via the contact form, and we can discuss your requirements and timeline."
    },
    {
      id: 3,
      question: "How can I enroll in your web development courses?",
      answer: "You can find my latest tutorials and courses on the MITECH HUB Academy YouTube channel. For premium, structured courses, you can visit the MITECH HUB platform linked in the Teaching section."
    },
    {
      id: 4,
      question: "Do you offer mentorship or 1-on-1 tutoring?",
      answer: "Absolutely. I provide mentorship for aspiring developers who want career guidance, portfolio reviews, or deep dives into specific technical concepts. Contact me directly to discuss availability and rates."
    }
  ],
  socials: {
    github: "https://github.com/",
    linkedin: "https://linkedin.com/",
    youtube: "https://youtube.com/",
    email: "contact@example.com"
  }
};
