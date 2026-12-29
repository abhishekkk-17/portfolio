// Edit this file to update the whole website.
export const profile = {
  name: 'Abhishek Prasad Hule',
  title: 'Computer Science Engineering Student',
  location: 'Pune, Maharashtra, India',
  email: 'abhishekhule205@gmail.com',
  linkedin: 'https://www.linkedin.com/in/abhishek-hule',
  github: 'https://github.com/abhishekkk-17',
  headline: 'Building digital experiences through code and creativity.',
  intro: 'I am a final-year Computer Science Engineering student at MIT-WPU, Pune, building full-stack web applications with React, Node.js and Django.',
  resume: '/Abhishek-Hule-CV-2027.pdf',
  photo: '/abhishek-2027.jpg',
}
export const intro = [
  "I'm a final-year B.Tech Computer Science Engineering student at MIT World Peace University, Pune, where I also completed my diploma in Computer Science Engineering. I build full-stack web applications using React, Node.js, Express.js, Django, MongoDB and PostgreSQL.",
  'I have completed two software development internships, at Salahkaar Consultants and TechPrimeLab, and two National Academic Immersion Programs: Cloud Computing at Bhartiya Skill Development University, Jaipur, and Machine Learning and Deep Learning at NIT Goa. Alongside AWS cloud and AI learning, I ranked in the top 10 percentile in Brainathon.',
]
export interface Photo { src: string; alt: string }
export interface Naip { title: string; university: string; city: string; date: string; summary: string; topics: string[]; certificate?: Photo; photos: Photo[] }
// Photos: put files in /public/naip/<place>/ and list them here as { src: '/naip/jaipur/photo-1.jpg', alt: 'what the photo shows' }.
export const naip: Naip[] = [
  { title: 'Cloud Computing', university: 'Bhartiya Skill Development University Jaipur', city: 'Jaipur', date: '9 – 14 January 2023', summary: 'A week of immersive learning in how modern cloud platforms work.', topics: ['Cloud concepts', 'Storage', 'Security', 'Networking'],
    certificate: { src: '/certificates/naip-jaipur.jpg', alt: 'Certificate, short term programme at Bhartiya Skill Development University Jaipur' }, photos: [] },
  { title: 'Foundations and Advances in Machine Learning and Deep Learning', university: 'National Institute of Technology Goa', city: 'Goa', date: '13 – 19 February 2026', summary: 'A seven-day training programme on the foundations and advances of machine learning and deep learning, from theory to practice, organised by the Department of Computer Science and Engineering.', topics: ['ML foundations', 'Advanced ML', 'Deep learning'],
    certificate: { src: '/certificates/naip-goa.jpg', alt: 'Certificate of participation, NAIP at NIT Goa' },
    photos: [
      { src: '/naip/goa/photo-1.jpg', alt: 'National Institute of Technology Goa campus building' },
      { src: '/naip/goa/photo-2.jpg', alt: 'Group photo of the programme participants' },
      { src: '/naip/goa/photo-3.jpg', alt: 'A lecture session during the programme' },
      { src: '/naip/goa/photo-4.jpg', alt: 'In front of a globe sculpture during the programme' },
      { src: '/naip/goa/photo-5.jpg', alt: 'At the NCPOR entrance' },
      { src: '/naip/goa/photo-6.jpg', alt: 'NCPOR signboard' },
      { src: '/naip/goa/photo-7.jpg', alt: 'A session in the NCPOR auditorium' },
    ] },
]
export const about = [
  "I am Abhishek, a final-year Computer Science Engineering student at MIT World Peace University, Pune. I enjoy turning ideas into working software, especially full-stack web applications where I get to work on everything from the database to the interface.",
  "My journey started at JSPM Blossom Public School, where I completed my 10th in 2020–21. I then chose a diploma in Computer Science Engineering at MIT-WPU, which gave me a practical grounding in programming, and I am now in the 4th year of my B.Tech at the same university, graduating in 2027.",
  "Alongside my studies I have completed two internships. At Salahkaar Consultants I built and maintained web applications with React and Django on a PostgreSQL database. At TechPrimeLab I developed a full-stack Project Management System on the MERN stack, designing the REST APIs, connecting MongoDB through Mongoose and building the dashboard, project modules and search.",
  "I like practical problems. My projects include an Online Voting System focused on security and transparency, and a computer-assisted learning system that supports children with disabilities through interactive educational activities.",
  "I keep strengthening my fundamentals in DSA, OOP and DBMS, and I completed Java and DSA certifications through Infosys Springboard. I learn best by building real things, and I am looking for chances to keep growing through projects and teamwork.",
  "Away from the screen I play football, sing, dance, train at the gym, listen to music and create bike and lifestyle content. I like to think the discipline from these habits carries over into my work.",
]
export const facts: [string, string][] = [
  ['Based in', 'Pune, Maharashtra, India'],
  ['University', 'MIT World Peace University'],
  ['Currently', 'B.Tech Computer Science Engineering, 4th year'],
  ['Graduating', '2027'],
  ['Experience', 'Two software development internships'],
]
export const strengths = ['Quick learner', 'Team collaboration', 'Time management', 'Continuous learning', 'Punctual and disciplined', 'Adaptable']
export const education = [
  { degree: 'B.Tech in Computer Science Engineering', school: 'MIT World Peace University, Pune', period: 'Currently in 4th year', detail: 'Expected graduation 2027' },
  { degree: 'Diploma in Computer Science Engineering', school: 'MIT World Peace University, Pune', period: '2021 – 2024', detail: 'Three-year diploma programme' }, // confirm the end year
  { degree: 'Class X (10th)', school: 'JSPM Blossom Public School', period: '2020 – 21', detail: 'Passed in 2021' },
]
export const experience = [
  { art: '/internships/techprimelab.svg', mark: 'TPL', role: 'Software Development Intern', company: 'TechPrimeLab Software Pvt. Ltd.', period: '21 July 2026 – 11 August 2026', note: 'Project-based internship', tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose', 'REST APIs'],
    points: ['Developed a full-stack Project Management System using React.js, Node.js, Express.js and MongoDB.', 'Designed REST APIs for CRUD operations and integrated MongoDB using Mongoose.', 'Built the dashboard, project listing, add/edit/delete project modules and search functionality.'] },
  { art: '/internships/salahkaar.svg', mark: 'SC', role: 'Software Development Intern', company: 'Salahkaar Consultants', period: 'January 2024 – July 2024', note: '', tags: ['React', 'Django', 'PostgreSQL', 'Python', 'JavaScript'],
    points: ['Developed and maintained web applications using React and Django.', 'Worked with PostgreSQL for database design and management.', 'Wrote and optimized backend and frontend code using Python and JavaScript.', 'Collaborated with team members to deliver project milestones efficiently.'] },
]
export const skills = [
  { group: 'Languages', items: ['Java', 'Python', 'JavaScript', 'PHP', 'SQL'] },
  { group: 'Frontend', items: ['React.js', 'HTML5', 'CSS3'] },
  { group: 'Backend', items: ['Node.js', 'Express.js', 'Django', 'REST APIs'] },
  { group: 'Databases', items: ['MongoDB', 'PostgreSQL', 'DBMS'] },
  { group: 'Core concepts', items: ['DSA', 'OOP'] },
  { group: 'Tools', items: ['Git', 'GitHub', 'VS Code', 'Postman'] },
]
export interface Project { title: string; description: string; tags: string[]; github?: string; live?: string; image?: string; mark?: string; art?: string; category?: string; status?: string }
// Add github / live / image (e.g. '/projects/pms.jpg' placed in /public/projects) to show links and screenshots.
export const projects: Project[] = [
  { title: 'Interview Avatar', description: 'An animated AI interviewer that asks questions out loud, listens to your spoken answers, scores each one and builds a final report with what to improve.', tags: ['React', 'Node.js', 'Express.js', 'Gemini API', 'Web Speech API'], category: 'AI · Full stack', art: '/projects/shots/interview-avatar.jpg', github: 'https://github.com/abhishekkk-17/interview-avatar', live: 'https://interview-avatar.vercel.app' },
  { title: 'Resume Analyzer', description: 'Upload a PDF resume and get a score, the keywords you are missing and specific edits for the role you want.', tags: ['React', 'Node.js', 'Express.js', 'Gemini API'], category: 'AI · Full stack', art: '/projects/shots/resume-analyzer.jpg', github: 'https://github.com/abhishekkk-17/resume-analyzer', live: 'https://resume-analyzer-kappa-blush.vercel.app' },
  { title: 'Pulse Chat', description: 'Real-time chat rooms where every message reaches everyone in the room instantly, with users joining and leaving live.', tags: ['React', 'Node.js', 'WebSockets', 'MongoDB'], category: 'Real-time · Full stack', art: '/projects/shots/pulse-chat.jpg', github: 'https://github.com/abhishekkk-17/realtime-chat-app', live: 'https://realtime-chat-app-kohl-mu.vercel.app' },
  { title: 'Knowledge Assistant (RAG)', description: 'Upload documents and ask questions in plain English. It answers only from your files, cites the exact source page, and says "not in your documents" instead of guessing. Includes login with roles and an admin page.', tags: ['React', 'TypeScript', 'Node.js', 'MongoDB', 'Gemini API', 'RAG'], category: 'AI · Full stack', art: '/projects/shots/rag-assistant.jpg', github: 'https://github.com/abhishekkk-17/rag-knowledge-assistant', live: 'https://rag-knowledge-assistant-alpha.vercel.app' },
  { title: 'Project Management System', description: 'A full-stack MERN web application with a dashboard, CRUD operations, an analytics graph, search and a responsive UI. Built during my TechPrimeLab internship.', tags: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'Mongoose'], category: 'Full stack · MERN', mark: 'PMS', art: '/projects/art/pms.svg', github: 'https://github.com/abhishekkk-17/Project-Management-System' },
  { title: 'Fraud Detection System (SecureBank)', description: 'A banking-style web application where users register, log in and make transactions, and a multithreaded Java backend scores each transaction for fraud using rules such as high amount, high frequency and repeated receiver. Suspicious and fraudulent transactions are flagged, written to an alert log for the admin, and reviewed in an admin dashboard.', tags: ['Java', 'MySQL', 'JDBC', 'Multithreading', 'HTML', 'CSS', 'JavaScript'], category: 'Backend · Java', mark: 'FDS', art: '/projects/art/fds.svg' },
  { title: 'Web Applications at Salahkaar Consultants', description: 'Developed and maintained web applications during my software development internship, working on the React frontend, the Django and Python backend, and database design and management in PostgreSQL.', tags: ['React', 'Django', 'Python', 'JavaScript', 'PostgreSQL'], category: 'Internship · Web app', mark: 'SC', art: '/projects/art/sc.svg' },
  { title: 'Computer-Assisted Cognitive Learning for Children with Disabilities', description: 'An interactive learning system that supports children with disabilities through engaging educational activities, improving cognitive skills and the learning experience.', tags: [], category: 'Education · Accessibility', mark: 'CCL', art: '/projects/art/ccl.svg' },
  { title: 'Online Voting System', description: 'A secure web-based voting platform where users can register, cast votes and manage the election process with improved transparency and security.', tags: [], category: 'Security · Web app', mark: 'OVS', art: '/projects/art/ovs.svg' },
]
export interface Cert { title: string; issuer?: string; detail?: string; date?: string; category: string; image?: string }
// Optional: add image: '/certificates/name.jpg' (file in /public/certificates) to any item to show the certificate.
// Items pointing to /certificates/temp/*.svg are temporary previews. Replace the path with your real file, e.g. '/certificates/java.jpg'.
export const certificates: Cert[] = [
  { category: 'AWS learning', title: 'AWS Cloud Practitioner Essentials', issuer: 'Amazon Web Services', image: '/certificates/temp/aws-cloud-practitioner-essentials.svg' },
  { category: 'AWS learning', title: 'AWS AI Practitioner', issuer: 'Amazon Web Services', image: '/certificates/temp/aws-ai-practitioner.svg' },
  { category: 'AWS learning', title: 'AWS Generative AI Developer', issuer: 'Amazon Web Services', image: '/certificates/temp/aws-generative-ai-developer.svg' },
  { category: 'AWS learning', title: 'AWS Machine Learning Engineer', issuer: 'Amazon Web Services', image: '/certificates/temp/aws-machine-learning-engineer.svg' },
  { category: 'AWS learning', title: 'AWS Cloud Ops Engineer', issuer: 'Amazon Web Services', image: '/certificates/temp/aws-cloud-ops-engineer.svg' },
  { category: 'Courses and certifications', title: 'Java Certification', issuer: 'Infosys Springboard', image: '/certificates/temp/java-certification.svg' },
  { category: 'Courses and certifications', title: 'DSA Certification', issuer: 'Infosys Springboard', image: '/certificates/temp/dsa-certification.svg' },
  { category: 'Courses and certifications', title: 'AI/ML Learning', image: '/certificates/temp/ai-ml-learning.svg' },
  { category: 'Courses and certifications', title: 'Advanced Excel', image: '/certificates/temp/advanced-excel.svg' },
  { category: 'Courses and certifications', title: 'Theory of Computation (Finite Automata)', image: '/certificates/temp/theory-of-computation-finite-automata.svg' },
  { category: 'Courses and certifications', title: 'Machine Learning', image: '/certificates/temp/machine-learning.svg' },
  { category: 'National Academic Immersion Program (NAIP)', title: 'NAIP: Cloud Computing', issuer: 'Bhartiya Skill Development University, Jaipur', date: '9 – 14 January 2023', detail: 'Cloud concepts, storage, security, networking and more.', image: '/certificates/naip-jaipur.jpg' },
  { category: 'National Academic Immersion Program (NAIP)', title: 'NAIP: Machine Learning and Deep Learning', issuer: 'National Institute of Technology Goa', date: '13 – 19 February 2026', detail: 'Foundations and advances in machine learning and deep learning.', image: '/certificates/naip-goa.jpg' },
  { category: 'Achievements', title: 'Top 10 percentile in Brainathon', issuer: 'Athos Edu Solutions', date: '2019 – 2020', image: '/certificates/brainathon.jpg' },
]
export const hobbies = ['Football', 'Singing', 'Dancing', 'Gym and fitness', 'Music', 'Bike and lifestyle content creation']
