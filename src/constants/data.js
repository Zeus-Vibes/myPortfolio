// Navigation
export const navLinks = [
    { id: 'hero', label: 'Home' },
    { id: 'about', label: 'About' },
    { id: 'education', label: 'Education' },
    { id: 'achievements', label: 'Achievements' },
    { id: 'skills', label: 'Skills' },
    { id: 'projects', label: 'Projects' },
    { id: 'certificates', label: 'Certificates' },
    { id: 'beyond', label: 'Beyond' },
    { id: 'contact', label: 'Contact' },
];

// Hero
export const heroData = {
    name: 'JADAV HIMESH',
    subtitle: 'Final-Year BCA Student | Tech & Sports Enthusiast',
    tagline: 'Not Your Average Coder.',
    cta: [
        { label: 'View Projects', href: '#projects', variant: 'primary' },
        { label: 'Contact Me', href: '#contact', variant: 'secondary' },
    ],
    frameCount: 232,
    frameBasePath: '/me/ezgif-frame-',
};

// About
export const aboutData = {
    objective:
        "A disciplined and results-driven final-year BCA student with a proven track record of academic excellence and competitive achievement. I merge strategic thinking from the chessboard with structured problem-solving in code, building efficient and scalable solutions while constantly pushing the boundaries of performance, both in technology and in sport.",
    stats: [
        { value: '8.76', label: 'CGPA', suffix: '' },
        { value: '3', label: 'University Rank', prefix: '#' },
        { value: '2025', label: 'Chess Champion', suffix: '' },
        { value: '5', label: 'Medals Won', suffix: '+' },
    ],
};

// Education
export const educationData = [
    {
        degree: 'Bachelor of Computer Application',
        institution: 'Sardar Vallabhbhai Global University',
        duration: '2023 – 2026',
        details: 'CGPA: 8.76 | Ranked 3rd (Semester 1 & 4)',
        icon: '🎓',
    },
    {
        degree: 'Higher Secondary Certificate (HSC)',
        institution: 'Ankur School',
        duration: 'Completed',
        details: 'Science Stream',
        icon: '📚',
    },
    {
        degree: 'Secondary School Certificate (SSC)',
        institution: 'Ankur School',
        duration: 'Completed',
        details: 'Foundation Years',
        icon: '🏫',
    },
];

// Achievements
export const achievementsData = [
    {
        title: 'SVGU Chess Champion',
        year: '2025',
        description: 'Gold Medalist and current University Chess Champion',
        medal: 'gold',
        icon: '♟️',
    },
    {
        title: 'Chess Bronze Medal',
        year: '2024',
        description: 'Bronze Medalist at the University Level Chess Tournament',
        medal: 'bronze',
        icon: '♟️',
    },
    {
        title: 'Open Gujarat Taekwondo',
        year: '',
        description: 'Silver Medalist at the Open Gujarat Taekwondo Championship',
        medal: 'silver',
        icon: '🥋',
    },
    {
        title: 'District Arm Wrestling',
        year: '',
        description: 'Bronze Medalist at the District Level Arm Wrestling event',
        medal: 'bronze',
        icon: '💪',
    },
    {
        title: 'University Rank 3rd',
        year: 'Sem 1 & 4',
        description: 'Ranked 3rd at University Level in Semester 1 and 4',
        medal: 'gold',
        icon: '🏆',
    },
];

// Skills
export const skillsData = {
    programming: {
        label: 'Programming',
        items: [
            { name: 'C', level: 85 },
            { name: 'C++', level: 80 },
            { name: 'Java', level: 75 },
            { name: 'Python', level: 80 },
            { name: 'NumPy', level: 70 },
            { name: 'Pandas', level: 70 },
            { name: 'Matplotlib', level: 65 },
        ],
    },
    web: {
        label: 'Web Development',
        items: [
            { name: 'HTML', level: 90 },
            { name: 'CSS', level: 85 },
            { name: 'JavaScript', level: 80 },
            { name: 'Bootstrap', level: 75 },
        ],
    },
    tools: {
        label: 'Tools & Platforms',
        items: [
            { name: 'Git', level: 80 },
            { name: 'GitHub', level: 85 },
            { name: 'VS Code', level: 90 },
            { name: 'Canva', level: 75 },
        ],
    },
};

// Projects
export const projectsData = [
    {
        title: 'Restaurant Website',
        description: 'A modern, responsive restaurant website with an elegant UI, menu showcase, and seamless user experience.',
        techStack: ['HTML', 'CSS', 'JavaScript'],
        liveUrl: '#',
        codeUrl: '#',
    },
    {
        title: 'Blogging Website',
        description: 'A clean blogging platform with article management, responsive design, and intuitive reading experience.',
        techStack: ['HTML', 'CSS', 'JavaScript'],
        liveUrl: '#',
        codeUrl: '#',
    },
    {
        title: 'Candy Game',
        description: 'An interactive candy-themed game built in C with engaging gameplay mechanics and score tracking.',
        techStack: ['C'],
        liveUrl: null,
        codeUrl: '#',
    },
    {
        title: 'Snake Game',
        description: 'Classic snake game implementation in C with smooth controls, scoring system, and increasing difficulty.',
        techStack: ['C'],
        liveUrl: null,
        codeUrl: '#',
    },
    {
        title: 'Data Analysis Project',
        description: 'Comprehensive data analysis using Python with visualizations, statistical insights, and trend identification.',
        techStack: ['Python', 'NumPy', 'Pandas', 'Matplotlib'],
        liveUrl: null,
        codeUrl: '#',
    },
];

// Certificates
export const certificatesData = [
    {
        title: 'Python Bootcamp',
        issuer: "Let's Upgrade",
        year: '2025',
    },
    {
        title: 'DSA with C++',
        issuer: "Let's Upgrade",
        year: '2025',
    },
    {
        title: 'Tally Prime Certification',
        issuer: 'Tally Education',
        year: '',
    },
    {
        title: 'WayToWeb Workshop',
        issuer: 'Workshop',
        year: '',
    },
    {
        title: 'Pythogram 3.0',
        issuer: "St. Xavier's College, Ahmedabad",
        year: '',
    },
    {
        title: 'Hackathon by Royal Technosoft',
        issuer: 'Team: Binary Ghosts',
        year: '',
    },
];

// Beyond Academics
export const beyondData = {
    languages: ['English', 'Hindi', 'Gujarati'],
    hobbies: [
        'Chess',
        'Competitive Programming',
        "Rubik's Cube",
        'Arm Wrestling',
        'Calisthenics',
    ],
    softSkills: [
        'Leadership',
        'Strategic Thinking',
        'Discipline',
        'Focus',
        'Resilience',
        'Innovation',
    ],
};

// Contact
export const contactData = {
    email: 'jadavhimesh7@gmail.com',
    phone: '9328920646',
    github: 'https://github.com/Himesh-Jadav',
    linkedin: 'https://www.linkedin.com/in/himesh-jadav-b22221308',
};

// Social Links
export const socialLinks = [
    { label: 'GitHub', url: 'https://github.com/Himesh-Jadav', icon: 'github' },
    { label: 'LinkedIn', url: 'https://www.linkedin.com/in/himesh-jadav-b22221308', icon: 'linkedin' },
    { label: 'Email', url: 'mailto:jadavhimesh7@gmail.com', icon: 'mail' },
];
