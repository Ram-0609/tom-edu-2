

export const navLinks = [
  { name: 'Home', href: '/' },
  { name: 'Services', href: '/services' },
  { name: 'About Us', href: '/about' },
  { name: 'Career', href: '/career' },
  { name: 'Course', href: '/course' },
  { name: 'Blog', href: '/blog' },
  { name: 'Contact Us', href: '/contact' },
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

export const services = [
  {
    title: 'App Development',
    description: 'We build high-performance, feature-rich mobile applications for Android and iOS platforms.',
    imageUrl: 'https://images.unsplash.com/photo-1551650975-87deedd944c3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxhcHAlMjBkZXZlbG9wbWVudHxlbnwwfHx8fDE3NTQzOTY0ODV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'app development'
  },
  {
    title: 'Web Design',
    description: 'Creating stunning, user-friendly websites that are both visually appealing and highly functional.',
    imageUrl: 'https://images.unsplash.com/photo-1547658719-da2b51169166?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXNpZ258ZW58MHx8fHwxNzU0Mzk2NTExfDA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'web design'
  },
  {
    title: 'Software Development',
    description: 'Custom software solutions designed to meet your unique business needs and streamline operations.',
    imageUrl: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxzb2Z0d2FyZSUyMGRldmVsb3BtZW50fGVufDB8fHx8MTc1NDM5NjUzMnww&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'software development'
  },
];

export const allServices = [
    {
        category: 'Website Design & Development',
        id: 'web-dev',
        items: [
            {
                id: 'e-commerce',
                name: 'ITES & BPO',
                description: 'E-Commerce Development involves creating online platforms for businesses to sell products or services digitally. It includes features like shopping carts, secure payment gateways, product catalogs, and user-friendly interfaces. Our team builds responsive, scalable, and customized e-commerce websites that enhance customer experience and boost online sales effectively for all business types.',
                imageUrl: 'https://images.unsplash.com/photo-1563013544-824ae1b704d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxpdGVzJTIwYnBvfGVufDB8fHx8MTc1NDM5MjgyMHww&ixlib=rb-4.1.0&q=80&w=1080',
                imageHint: 'customer service'
            },
            {
                id: 'static-dynamic',
                name: 'Digital Marketing',
                description: 'From simple, lightning-fast static sites to complex, data-driven dynamic websites, we deliver solutions that fit your content and interactivity needs.',
                imageUrl: 'https://images.unsplash.com/photo-1557862921-37829c790f19?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxkaWdpdGFsJTIwbWFya2V0aW5nfGVufDB8fHx8MTc1NDM5MjkzNnww&ixlib=rb-4.1.0&q=80&w=1080',
                imageHint: 'marketing chart'
            },
            {
                id: 'web-apps',
                name: 'Web Development',
                description: 'Develop robust, scalable web applications for a variety of business purposes, including internal tools, customer portals, and SaaS products.',
                imageUrl: 'https://images.unsplash.com/photo-1542744173-8e7e53415bb0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHx3ZWIlMjBkZXZlbG9wbWVudHxlbnwwfHx8fDE3NTQzOTMwMDl8MA&ixlib=rb-4.1.0&q=80&w=1080',
                imageHint: 'team meeting'
            },
        ],
    },
    {
        category: 'App Development',
        id: 'app-dev',
        items: [
            {
                id: 'android',
                name: 'Android Application Development',
                description: 'Custom Android apps that offer a seamless user experience. We leverage the latest technologies to build apps that are fast, reliable, and engaging.',
                imageUrl: 'https://images.unsplash.com/photo-1607252650355-f7fd0460ccdb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxhbmRyb2lkfGVufDB8fHx8MTc1NDM4NjM1N3ww&ixlib=rb-4.1.0&q=80&w=1080',
                imageHint: 'android logo'
            },
            {
                id: 'ios',
                name: 'iOS Application Development',
                description: 'Elegant and high-performance iOS apps for iPhone and iPad. Our development process focuses on quality, security, and user-centric design.',
                imageUrl: 'https://images.unsplash.com/photo-1605106250963-8d1c0a8c9b4a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxpb3N8ZW58MHx8fHwxNzU0MzkzMjc3fDA&ixlib=rb-4.1.0&q=80&w=1080',
                imageHint: 'iphone apps'
            },
        ],
    },
    {
        category: 'Software Solutions',
        id: 'software-solutions',
        items: [
            {
                id: 'custom-software',
                name: 'Custom Software',
                description: 'Tailored software solutions designed to meet the unique needs of your business. We build scalable, secure, and efficient applications from the ground up.',
                imageUrl: 'https://placehold.co/600x400.png',
                imageHint: 'software architecture'
            },
            {
                id: 'data-analytics',
                name: 'Data Analytics',
                description: 'Unlock insights from your data with our advanced analytics services. We help you make data-driven decisions to optimize performance and drive growth.',
                imageUrl: 'https://placehold.co/600x400.png',
                imageHint: 'data charts'
            },
        ],
    },
];

export const courses = [
  {
    name: 'Frontend Development',
    type: 'Online',
    duration: '12 Weeks',
    about: 'Master the art of creating beautiful, responsive user interfaces with HTML, CSS, and JavaScript frameworks like React.',
    modules: ['HTML5 & CSS3', 'JavaScript Fundamentals', 'React & Redux', 'Responsive Design', 'API Integration'],
    highlights: ['Live Projects', 'Expert Mentors', 'Certification'],
    keyFeatures: ['Code Reviews', 'Career Support', 'Flexible Schedule'],
    whatYouWillLearn: ['Building modern web UIs', 'State management with Redux', 'Consuming REST APIs'],
    imageUrl: 'https://t3.ftcdn.net/jpg/02/54/33/36/360_F_254333618_CGCoQkXnCv37gi6vfw8i1zD6PV1IS0pV.jpg',
    imageHint: 'frontend code'
  },
  {
    name: 'Full Stack Development',
    type: 'Hybrid',
    duration: '24 Weeks',
    about: 'Become a versatile developer by learning both frontend and backend technologies, including Node.js, Express, and MongoDB.',
    modules: ['Frontend Fundamentals', 'Node.js & Express', 'Databases (SQL & NoSQL)', 'Authentication & Security', 'Deployment'],
    highlights: ['End-to-end Project', 'Comprehensive Curriculum', 'Job Assistance'],
    keyFeatures: ['Full-stack Application', 'DevOps basics', 'Portfolio Building'],
    whatYouWillLearn: ['Creating complete web applications', 'API design and development', 'Database management'],
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSmzokm-wIzwsrg-rZ6MKc2QeIN6Yci-2MnMg&s',
    imageHint: 'server architecture'
  },
  {
    name: 'Web Development',
    type: 'Online',
    duration: '16 Weeks',
    about: 'A comprehensive course covering all aspects of web development, from basics to advanced topics.',
    modules: ['HTML/CSS/JS', 'Backend with Python (Django)', 'Databases', 'Version Control (Git)'],
    highlights: ['Real-world projects', 'Mentorship', 'Certification'],
    keyFeatures: ['Practical skills', 'Project-based learning', 'Community access'],
    whatYouWillLearn: ['How to build a full-featured web application', 'Database design', 'Deployment strategies'],
    imageUrl: 'https://media.licdn.com/dms/image/v2/D4E12AQEmZVQcb8IarA/article-cover_image-shrink_720_1280/article-cover_image-shrink_720_1280/0/1723569063348?e=2147483647&v=beta&t=l2T5XfSKIQ0BdHP-NO0yyQt0-iP_lwAWP4ylWXkZDlI',
    imageHint: 'web design'
  },
  {
    name: 'Prompt Engineering',
    type: 'Online',
    duration: '4 Weeks',
    about: 'Learn how to effectively communicate with AI models like GPT to get the desired output for various applications.',
    modules: ['Introduction to LLMs', 'Advanced Prompting Techniques', 'Fine-tuning Basics', 'AI Ethics'],
    highlights: ['Cutting-edge skills', 'Hands-on practice', 'Expert-led sessions'],
    keyFeatures: ['Practical examples', 'Use-case exploration', 'Small class size'],
    whatYouWillLearn: ['Crafting effective prompts', 'Optimizing AI responses', 'Integrating AI into workflows'],
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRxBubEKAZDnlrMpOZGB7kut_3rIwgLVHQj3A&s',
    imageHint: 'ai prompt'
  },
  {
    name: 'Firebase Studio',
    type: 'Online',
    duration: '6 Weeks',
    about: 'Unlock the power of Google\'s Firebase platform to build and deploy web and mobile applications faster.',
    modules: ['Firestore Database', 'Firebase Authentication', 'Cloud Functions', 'Hosting', 'Firebase Extensions'],
    highlights: ['Google Technology', 'Rapid Development', 'Scalable solutions'],
    keyFeatures: ['Serverless architecture', 'Real-time data sync', 'Full app lifecycle management'],
    whatYouWillLearn: ['Building serverless apps', 'Implementing secure user authentication', 'Automating backend logic'],
    imageUrl: 'https://media2.dev.to/dynamic/image/width=1000,height=500,fit=cover,gravity=auto,format=auto/https%3A%2F%2Fdev-to-uploads.s3.amazonaws.com%2Fuploads%2Farticles%2Fr0x6525e988x1j45hl6w.png',
    imageHint: 'firebase logo'
  },
  {
    name: 'Android Mobile Apps',
    type: 'Offline',
    duration: '16 Weeks',
    about: 'Dive into native Android development using Kotlin and Jetpack Compose to build modern, efficient mobile apps.',
    modules: ['Kotlin Fundamentals', 'UI with Jetpack Compose', 'MVVM Architecture', 'Networking with Retrofit', 'Publishing on Play Store'],
    highlights: ['Official Google curriculum', 'Build a portfolio app', 'Career guidance'],
    keyFeatures: ['Modern development practices', 'Hands-on coding', 'Expert instructors'],
    whatYouWillLearn: ['Building native Android apps from scratch', 'Implementing modern UI/UX', 'Publishing and maintaining apps'],
    imageUrl: 'https://t3.ftcdn.net/jpg/05/00/79/02/360_F_500790266_gaZS8kRQeZsUbD1zKOJJ8bjI0uwNLghi.jpg',
    imageHint: 'android development'
  },
  {
    name: 'iOS Mobile Apps',
    type: 'Offline',
    duration: '16 Weeks',
    about: 'Learn to build beautiful and performant applications for the Apple ecosystem using Swift and SwiftUI.',
    modules: ['Swift Programming', 'SwiftUI for UI development', 'Data Persistence with Core Data', 'Networking', 'App Store Submission'],
    highlights: ['Apple\'s latest technologies', 'Project-based learning', 'Portfolio development'],
    keyFeatures: ['Focus on design principles', 'Code quality and best practices', 'Small batch sizes'],
    whatYouWillLearn: ['Developing native iOS and iPadOS apps', 'Using Apple\'s frameworks effectively', 'The app submission process'],
    imageUrl: 'https://plus.unsplash.com/premium_photo-1719930119086-b959a1490459?fm=jpg&q=60&w=3000&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTN8fGlwaG9uZSUyMGFwcHN8ZW58MHx8MHx8fDA%3D',
    imageHint: 'ios development'
  },
  {
    name: 'Custom Software Tools',
    type: 'Corporate Training',
    duration: 'Varies',
    about: 'Customized training programs for businesses looking to upskill their teams in specific software and tools.',
    modules: ['Tailored Curriculum', 'On-site or Remote', 'Based on company needs'],
    highlights: ['Personalized content', 'Flexible scheduling', 'Experienced trainers'],
    keyFeatures: ['Addresses specific skill gaps', 'Improves team productivity', 'Hands-on workshops'],
    whatYouWillLearn: ['Proficiency in specific tools/technologies', 'Best practices for your tech stack', 'Improved team collaboration'],
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYB6R7_msHkYXlAMJqduuxbLYl9GGhWxX9PQ&s',
    imageHint: 'corporate training'
  },
];
export const whyChooseUs = {
    mission: {
        title: 'Our Mission and Goals',
        content: 'Our mission is to bridge the gap between academia and industry by providing practical, hands-on training and real-world development services. We aim to empower individuals and businesses with the skills and solutions they need to thrive in the digital age.',
        imageUrl: 'https://images.unsplash.com/photo-1573496774435-6435fd2897f7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxidXNpbmVzcyUyMG1pc3Npb258ZW58MHx8fHwxNzU0Mzk4MDY3fDA&ixlib=rb-4.1.0&q=80&w=1080',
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

export const blogPosts = [
  {
    slug: 'the-rise-of-ai-in-web-development',
    title: 'The Rise of AI in Web Development',
    excerpt: 'Explore how Artificial Intelligence is revolutionizing the way we build websites and applications.',
    author: 'Jane Doe',
    date: 'Oct 10, 2023',
    imageUrl: 'https://media.istockphoto.com/id/1790814384/photo/natural-language-processing.jpg?s=612x612&w=0&k=20&c=ra9ZbtRvF7IgMm_JQc4Fqi_4M5bsI532BUdu_Kr8xJA=',
    imageHint: 'artificial intelligence',
    content: `<p>Artificial Intelligence (AI) is revolutionizing many industries, and web development is no exception. From automating repetitive tasks to enhancing user experience through personalization and smart design, AI is playing an increasingly critical role in how websites are created, maintained, and improved.</p><p>AI in web development refers to the use of machine learning, natural language processing, and other intelligent technologies to assist or automate aspects of designing, building, and optimizing websites.</p><h3>Features:</h3><ul><li>Chatbots answering user queries</li><li>Website builders using AI for layout generation</li><li>AI-driven SEO optimization</li><li>Content personalization based on user behavior</li></ul>`
  },
  {
    slug: 'a-guide-to-choosing-your-first-programming-language',
    title: 'A Guide to Choosing Your First Programming Language',
    excerpt: 'Feeling lost in the sea of programming languages? This guide will help you make an informed decision.',
    author: 'John Smith',
    date: 'Oct 15, 2023',
    imageUrl: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRG45EAOzk9wppjU9ABAJLWNzEZ4CyU0OrGGFI4IuCpZuui6kJGFgvMjs0TGTwsaf-chS4&usqp=CAU',
    imageHint: 'code screen',
    content: `<p>Choosing your first programming language can feel overwhelming with so many options available, but the right choice depends on your goals, interests, and learning style. If you\'re aiming to build websites, HTML, CSS, and JavaScript are essential starting points for frontend development. For backend development, Python is often recommended due to its simple syntax and wide range of applications—from web development and data analysis to artificial intelligence and automation. Python is beginner-friendly and has a massive supportive community, making it perfect for new coders.</p><p>If you\'re interested in mobile app development, Java (for Android) or Swift (for iOS) are industry standards. For those leaning toward game development, C# with Unity or C++ for high-performance games can be ideal. On the other hand, JavaScript is versatile for both frontend and backend (using Node.js), making it a great all-rounder for web applications. It\'s also important to consider community support, available learning resources, and job demand when making your decision.</p><p>No matter which language you start with, the most crucial part is to focus on mastering the fundamentals of programming—such as logic, problem-solving, and syntax structure—as these concepts are transferable to other languages later. Begin with a language that aligns with your project goals or interests, stay consistent, and gradually build confidence as you move forward in your programming journey.</p>`
  },
  {
    slug: 'full-stack-vs-specialization-which-path-is-right-for-you',
    title: 'Full Stack vs. Specialization: Which Path is Right for You?',
    excerpt: 'Full stack developers handle both frontend and backend, offering versatility across the entire web development process. Specialists focus deeply on one area, like UI design or backend systems, gaining expert-level skills. Choose full stack for flexibility or specialization for in-depth mastery—both paths offer strong career opportunities.',
    author: 'Emily White',
    date: 'Oct 20, 2023',
    imageUrl: 'https://img.freepik.com/free-photo/person-front-computer-working-html_23-2150040428.jpg',
    imageHint: 'career path',
    content: `<p>When starting a career in software development, one of the biggest decisions you’ll face is whether to become a full stack developer or specialize in a specific area like frontend, backend, or database development. A full stack developer is skilled in both frontend (user interface) and backend (server-side) technologies, offering a broad understanding of the entire development process. This path is ideal for those who enjoy working on multiple layers of an application, solving a variety of problems, and contributing to every phase of a project. Full stack developers are especially valuable in startups or small teams where versatility is key.</p><p>On the other hand, specialization allows you to deeply focus on one domain, such as crafting elegant and responsive interfaces (frontend), building powerful and scalable server logic (backend), or managing data with efficiency and security (database/DevOps). Specializing helps you become an expert in your chosen field, making you highly desirable for roles in larger companies where deep technical knowledge is needed.</p><p>While full stack developers gain flexibility and broader job opportunities, specialists often earn more in their niche due to their expertise. Ultimately, the right path depends on your interests, career goals, and preferred work style. If you love variety and rapid learning, full stack may be for you. If you enjoy mastering one craft and solving complex domain-specific challenges, specialization could be your best route. Whichever you choose, both paths offer exciting opportunities in today’s fast-evolving tech industry.</p>`
  },
];

    