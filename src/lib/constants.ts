

export const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'About Us', href: '/about' },
  { name: 'Career', href: '/career' },
  { name: 'Course', href: '/course' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact Us', href: '/contact' },
];

export const adminNavLinks = [
    { name: 'Dashboard', href: '/admin' },
    { name: 'Courses', href: '/admin/courses' },
    { name: 'Services', href: '/admin/services' },
    { name: 'Blog', href: '/admin/blog' },
    { name: 'Careers', href: '/admin/careers' },
];


export const serviceDropdown = [
  {
    heading: 'Website Design & Development',
    links: [
      { name: 'E-Commerce Development', href: '/services#web-dev' },
      { name: 'Static & Dynamic Website Development', href: '/services#web-dev' },
      { name: 'Web Applications', href: '/services#web-dev' },
    ],
  },
  {
    heading: 'App Development',
    links: [
      { name: 'Android Application Development', href: '/services#app-dev' },
      { name: 'iOS Application Development', href: '/services#app-dev' },
    ],
  },
  {
    heading: 'Software Solutions',
    links: [
        { name: 'Custom Software', href: '/services#software-solutions'},
        { name: 'Data Analytics', href: '/services#software-solutions'},
    ],
  }
];

export const whyChooseUs = {
    mission: {
        title: 'Our Mission and Goals',
        content: 'Our mission is to bridge the gap between academia and industry by providing practical, hands-on training and real-world development services. We aim to empower individuals and businesses with the skills and solutions they need to thrive in the digital age.',
        imageUrl: 'https://i.pinimg.com/736x/f1/44/d4/f144d43dd8e7d3fa429cd6ef4a8e9e31.jpg',
        imageHint: 'business mission'
    },
    support: {
        title: 'Support and Services Provided',
        content: 'We offer comprehensive support to our students and clients, including career counseling, placement assistance, and ongoing technical support for our projects. Our dedicated team is committed to ensuring your success and satisfaction every step of the way.',
        imageUrl: 'https://images.unsplash.com/photo-1573497491208-6b1acb260507?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxzdXBwb3J0JTIwc2VydmljZXN8ZW58MHx8fHwxNzU0Mzk4MDk1fDA&ixlib=rb-4.1.0&q=80&w=1080',
        imageHint: 'support services'
    }
};

export const aboutUs = {
    visionAndMission: {
        title: 'Our Vision and Mission',
        vision: 'Our vision is to be a leading center for technology education and software development, recognized for our commitment to quality, innovation, and student success. We aspire to create a community of skilled professionals who can drive technological advancement.',
        mission: 'Our mission is to provide accessible, high-quality technical education and cutting-edge software solutions. We are dedicated to fostering a learning environment that encourages practical skills, critical thinking, and a passion for technology.'
    },
    coachingServices: {
        title: 'Best Coaching Services in Thanjavur',
        content: 'TOM Education Hub is proud to be recognized as one of the best coaching centers in Thanjavur. Our state-of-the-art facility, experienced instructors, and industry-aligned curriculum set us apart. We provide personalized attention and a supportive atmosphere, ensuring that every student reaches their full potential. Our success stories are a testament to our quality and dedication.'
    }
}

export const courses = [
  {
    name: 'Frontend Development',
    type: 'Online',
    duration: '12 Weeks',
    about: 'Master HTML, CSS, JavaScript, and React to build stunning user interfaces.',
    imageUrl: 'https://images.unsplash.com/photo-1587620962725-abab7fe55159?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxmcm9udGVuZCUyMGRldmVsb3BtZW50fGVufDB8fHx8MTc1NDM5ODExNXww&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'frontend code',
    modules: ['HTML5 & CSS3', 'JavaScript Fundamentals', 'Advanced React', 'State Management'],
    highlights: ['Live Projects', 'Code Reviews', 'Mentor Support'],
    keyFeatures: ['Industry-standard curriculum', 'Expert instructors', 'Career guidance'],
    whatYouWillLearn: ['Building responsive websites', 'Creating interactive UIs', 'Deploying applications']
  },
  {
    name: 'Backend Development',
    type: 'Offline',
    duration: '16 Weeks',
    about: 'Learn Node.js, Express, and database management to build robust server-side applications.',
    imageUrl: 'https://images.unsplash.com/photo-1510915228340-29c85a43dcfe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxiYWNrZW5kJTIwZGV2ZWxvcG1lbnR8ZW58MHx8fHwxNzU0Mzk4MTIyfDA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'backend code',
    modules: ['Node.js & Express', 'RESTful APIs', 'MongoDB', 'Authentication & Security'],
    highlights: ['Real-world API development', 'Database design', 'Scalability concepts'],
    keyFeatures: ['Hands-on projects', 'Flexible learning schedule', 'Placement assistance'],
    whatYouWillLearn: ['Building secure APIs', 'Managing databases', 'Understanding server architecture']
  },
  {
    name: 'Full-Stack Development',
    type: 'Online',
    duration: '24 Weeks',
    about: 'Become a complete developer by mastering both frontend and backend technologies.',
    imageUrl: 'https://images.unsplash.com/photo-1542831371-29b0f74f9713?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxmdWxsLXN0YWNrJTIwZGV2ZWxvcG1lbnR8ZW58MHx8fHwxNzU0Mzk4MTI3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'full-stack code',
    modules: ['Frontend Frameworks', 'Backend APIs', 'Databases', 'DevOps Basics'],
    highlights: ['End-to-end project development', 'CI/CD pipeline setup', 'Cloud deployment'],
    keyFeatures: ['Comprehensive curriculum', 'Job-ready skills', 'Portfolio development'],
    whatYouWillLearn: ['Building and deploying full applications', 'Integrating frontend and backend', 'Version control with Git']
  },
];

export const services = [
    {
        title: 'E-Commerce Development',
        description: 'We build scalable and secure e-commerce platforms tailored to your business needs.',
        imageUrl: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxlLWNvbW1lcmNlJTIwZGV2ZWxvcG1lbnR8ZW58MHx8fHwxNzU0Mzk4MTQwfDA&ixlib=rb-4.1.0&q=80&w=1080',
        imageHint: 'e-commerce shopping'
    },
    {
        title: 'Custom Software Solutions',
        description: 'From concept to deployment, we create custom software to streamline your operations.',
        imageUrl: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjdXN0b20lMjBzb2Z0d2FyZSUyMHNvbHV0aW9uc3xlbnwwfHx8fDE3NTQzOTgxNDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
        imageHint: 'custom software'
    },
    {
        title: 'Android App Development',
        description: 'Engage your users with high-performance, feature-rich Android applications.',
        imageUrl: 'https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxhbmRyb2lkJTIwYXBwJTIwZGV2ZWxvcG1lbnR8ZW58MHx8fHwxNzU0Mzk4MTQ5fDA&ixlib=rb-4.1.0&q=80&w=1080',
        imageHint: 'android development'
    },
];

export const allServices = [
    {
        id: 'web-dev',
        category: 'Website Design & Development',
        items: [
            {
                id: 'e-commerce',
                name: 'E-Commerce Development',
                description: 'We build scalable and secure e-commerce platforms tailored to your business needs, from startups to large enterprises.',
                imageUrl: 'https://images.unsplash.com/photo-1556740738-b6a63e27c4df?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxlLWNvbW1lcmNlJTIwZGV2ZWxvcG1lbnR8ZW58MHx8fHwxNzU0Mzk4MTQwfDA&ixlib=rb-4.1.0&q=80&w=1080',
                imageHint: 'e-commerce shopping'
            },
            {
                id: 'static-dynamic',
                name: 'Static & Dynamic Website Development',
                description: 'Creating stunning, responsive websites that deliver exceptional user experiences and drive engagement.',
                imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHx3ZWJzaXRlJTIwZGV2ZWxvcG1lbnR8ZW58MHx8fHwxNzU0Mzk4MTY3fDA&ixlib=rb-4.1.0&q=80&w=1080',
                imageHint: 'website development'
            },
            {
                id: 'web-apps',
                name: 'Web Applications',
                description: 'Developing powerful and intuitive web applications to solve complex business challenges and improve efficiency.',
                imageUrl: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHx3ZWIlMjBhcHBsaWNhdGlvbnN8ZW58MHx8fHwxNzU0Mzk4MTcxfDA&ixlib=rb-4.1.0&q=80&w=1080',
                imageHint: 'web applications'
            }
        ]
    },
    {
        id: 'app-dev',
        category: 'App Development',
        items: [
            {
                id: 'android',
                name: 'Android Application Development',
                description: 'Engage your users with high-performance, feature-rich Android applications built for the modern user.',
                imageUrl: 'https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxhbmRyb2lkJTIwYXBwJTIwZGV2ZWxvcG1lbnR8ZW58MHx8fHwxNzU0Mzk4MTQ5fDA&ixlib=rb-4.1.0&q=80&w=1080',
                imageHint: 'android development'
            },
            {
                id: 'ios',
                name: 'iOS Application Development',
                description: 'Creating sleek, intuitive, and powerful iOS applications that capture the essence of your brand on Apple devices.',
                imageUrl: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxpb3MlMjBhcHBsaWNhdGlvbiUyMGRldmVsb3BtZW50fGVufDB8fHx8MTc1NDM5ODE4N3ww&ixlib=rb-4.1.0&q=80&w=1080',
                imageHint: 'ios development'
            }
        ]
    },
    {
        id: 'software-solutions',
        category: 'Software Solutions',
        items: [
            {
                id: 'custom-software',
                name: 'Custom Software',
                description: 'From concept to deployment, we create custom software to streamline your operations and drive growth.',
                imageUrl: 'https://images.unsplash.com/photo-1556761175-b413da4baf72?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxjdXN0b20lMjBzb2Z0d2FyZSUyMHNvbHV0aW9uc3xlbnwwfHx8fDE3NTQzOTgxNDV8MA&ixlib=rb-4.1.0&q=80&w=1080',
                imageHint: 'custom software'
            },
            {
                id: 'data-analytics',
                name: 'Data Analytics',
                description: 'Unlock insights from your data with our advanced analytics services to make informed business decisions.',
                imageUrl: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxkYXRhJTIwYW5hbHl0aWNzfGVufDB8fHx8MTc1NDM5ODE5Nnww&ixlib=rb-4.1.0&q=80&w=1080',
                imageHint: 'data analytics'
            }
        ]
    }
];

export const blogPosts = [
  {
    slug: 'mastering-react-hooks',
    title: 'Mastering React Hooks: A Deep Dive',
    excerpt: 'Unlock the full potential of React by mastering hooks. This guide covers everything from useState to custom hooks.',
    author: 'Jane Doe',
    date: 'October 20, 2023',
    imageUrl: 'https://images.unsplash.com/photo-1633356122544-f134324a6cee?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxyZWFjdCUyMGhvb2tzfGVufDB8fHx8MTc1NDM5ODIxNHww&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'react code',
    content: `
      <p>React Hooks have revolutionized the way we write components. In this post, we'll explore the most important hooks and how to use them effectively.</p>
      <h2>useState: The Foundation</h2>
      <p>The <code>useState</code> hook is the most basic and essential hook. It allows you to add state to functional components...</p>
      <h2>useEffect: Handling Side Effects</h2>
      <p>The <code>useEffect</code> hook lets you perform side effects in function components. It's a close replacement for <code>componentDidMount</code>, <code>componentDidUpdate</code>, and <code>componentWillUnmount</code>...</p>
    `
  },
  {
    slug: 'tailwind-css-for-beginners',
    title: 'Tailwind CSS for Beginners',
    excerpt: 'Learn how to rapidly build modern websites without ever leaving your HTML, using the utility-first CSS framework.',
    author: 'John Smith',
    date: 'October 15, 2023',
    imageUrl: 'https://images.unsplash.com/photo-1617042375876-a13e36732a04?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHx0YWlsd2luZCUyMGNzcyfGVufDB8fHx8MTc1NDM5ODIyMXww&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'css code',
    content: `
      <p>Tailwind CSS is a utility-first CSS framework that provides low-level utility classes to build custom designs without writing any CSS.</p>
      <h2>Why Tailwind?</h2>
      <p>It offers a unique approach that makes styling faster and more maintainable...</p>
    `
  },
  {
    slug: 'career-in-tech',
    title: 'Navigating Your Career Path in Tech',
    excerpt: 'The tech industry is vast and ever-changing. Here are some tips on how to find your place and grow your career.',
    author: 'Emily White',
    date: 'October 10, 2023',
    imageUrl: 'https://images.unsplash.com/photo-1550439062-609e1531270e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHx0ZWNoJTIwY2FyZWVyfGVufDB8fHx8MTc1NDM5ODIyNnww&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'career path',
    content: `
      <p>Choosing a career path in technology can be overwhelming. This guide will help you understand the different roles and find the one that's right for you.</p>
      <h2>Specialization is Key</h2>
      <p>Whether it's frontend, backend, data science, or cybersecurity, finding a niche is crucial for long-term success...</p>
    `
  }
];

export const jobOpenings = [
  {
    title: 'Senior Frontend Developer',
    location: 'Thanjavur, India',
    type: 'Full-time',
  },
  {
    title: 'Lead Mobile App Instructor',
    location: 'Thanjavur',
    type: 'Part-time',
  },
  {
    title: 'Business Development Manager',
    location: 'Thanjavur, India',
    type: 'Full-time',
  },
];
