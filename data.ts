
import type { ReactNode } from 'react';

export interface Job {
  id: number;
  title: string;
  company: string;
  location: string;
  type: 'Full-time' | 'Part-time' | 'Contract';
  description: string;
  responsibilities: string[];
  qualifications: string[];
}

export interface Testimonial {
  quote: string;
  name: string;
  title: string;
  company: string;
}

export interface TeamMember {
  name: string;
  role: string;
  imageUrl: string;
}

export interface IconProps {
  className?: string;
  [key: string]: any;
}

export const SAMPLE_JOBS: Job[] = [
  { id: 1, title: 'Senior Frontend Engineer', company: 'Innovatech Solutions', location: 'Remote', type: 'Full-time', description: 'We are seeking an experienced Senior Frontend Engineer to lead the development of our next-generation user interfaces.', responsibilities: ['Develop new user-facing features', 'Build reusable code and libraries for future use', 'Ensure the technical feasibility of UI/UX designs', 'Optimize application for maximum speed and scalability'], qualifications: ['5+ years of experience with React', 'Strong proficiency in JavaScript, including DOM manipulation and the JavaScript object model', 'Experience with modern frontend build pipelines and tools', 'Familiarity with RESTful APIs'], },
  { id: 2, title: 'UX/UI Designer', company: 'Creative Minds Inc.', location: 'New York, NY', type: 'Full-time', description: 'Join our award-winning design team to create intuitive and beautiful experiences for our users.', responsibilities: ['Gather and evaluate user requirements in collaboration with product managers and engineers', 'Illustrate design ideas using storyboards, process flows and sitemaps', 'Design graphical user interface elements, like menus, tabs and widgets'], qualifications: ['Proven work experience as a UI/UX Designer or similar role', 'Portfolio of design projects', 'Knowledge of wireframe tools (e.g. Wireframe.cc and InVision)', 'Up-to-date knowledge of design software like Adobe Illustrator and Photoshop'], },
  { id: 3, title: 'Product Manager', company: 'Future Forward', location: 'San Francisco, CA', type: 'Full-time', description: 'We are looking for an entrepreneurial Product Manager to drive product strategy and execution.', responsibilities: ['Define the product strategy and roadmap', 'Deliver MRDs and PRDs with prioritized features and corresponding justification', 'Work with external third parties to assess partnerships and licensing opportunities', 'Be an expert with respect to the competition'], qualifications: ['Proven work experience in product management or as an associate product manager', 'Proven track record of managing all aspects of a successful product throughout its lifecycle', 'Solid technical background with understanding and/or hands-on experience in software development and web technologies'], },
  { id: 4, title: 'Data Scientist', company: 'QuantumLeap Analytics', location: 'Austin, TX', type: 'Full-time', description: 'Use your analytical skills to extract valuable insights from our data and help us make smarter decisions.', responsibilities: ['Identify valuable data sources and automate collection processes', 'Undertake preprocessing of structured and unstructured data', 'Build predictive models and machine-learning algorithms', 'Present information using data visualization techniques'], qualifications: ['Proven experience as a Data Scientist or Data Analyst', 'Experience in data mining', 'Understanding of machine-learning and operations research', 'Knowledge of R, SQL and Python; familiarity with Scala, Java or C++ is an asset'], },
  { id: 5, title: 'Cloud Solutions Architect', company: 'SkyHigh Infra', location: 'Remote', type: 'Contract', description: 'Design and deploy scalable, highly available, and fault-tolerant systems on AWS/Azure/GCP.', responsibilities: ['Lead the design, implementation, and expansion of the organization’s enterprise computing and cloud computing solutions', 'Provide advanced systems and architectural guidance to development teams', 'Develop and maintain the company’s cloud infrastructure'], qualifications: ['Proven experience as a Cloud Architect or similar role', 'Positive attitude and a strong commitment to delivering quality work', 'Excellent knowledge of cloud computing technologies and current computing trends', 'Effective communication skills (written and verbal)'], },
  { id: 6, title: 'Digital Marketing Specialist', company: 'GrowthHackers LLC', location: 'Boston, MA', type: 'Full-time', description: 'Drive our online presence and lead generation efforts through innovative digital marketing campaigns.', responsibilities: ['Plan and execute all digital marketing, including SEO/SEM, marketing database, email, social media and display advertising campaigns', 'Measure and report performance of all digital marketing campaigns', 'Identify trends and insights, and optimize spend and performance based on the insights'], qualifications: ['Proven working experience in digital marketing', 'Demonstrable experience leading and managing SEO/SEM, marketing database, email, social media and/or display advertising campaigns', 'Highly creative with experience in identifying target audiences and devising digital campaigns that engage, inform and motivate'], },
  { id: 7, title: 'IT Support Technician', company: 'TechRelief', location: 'Chicago, IL', type: 'Part-time', description: 'Provide first-level contact and convey resolutions to customer issues.', responsibilities: ['Provide first level contact and convey resolutions to customer issues', 'Properly escalate unresolved queries to the next level of support', 'Track, route and redirect problems to correct resources', 'Walk customers through problem solving process'], qualifications: ['Proven working experience in providing help desk support', 'Proficiency in English', 'Working knowledge of help desk software, databases and remote control', 'Strong client-facing and communication skills'], },
  { id: 8, title: 'HR Generalist', company: 'PeopleFirst Corp', location: 'Denver, CO', type: 'Full-time', description: 'Support our employees and help build a world-class team and culture.', responsibilities: ['Administer compensation and benefit plans', 'Assist in talent acquisition and recruitment processes', 'Conduct employee onboarding and help organize training & development initiatives', 'Provide support to employees in various HR-related topics'], qualifications: ['Proven experience as an HR Generalist', 'Understanding of general human resources policies and procedures', 'Good knowledge of employment/labor laws', 'Outstanding knowledge of MS Office; HRIS systems will be a plus'], },
];

export const TESTIMONIALS: Testimonial[] = [
    { quote: "Prohire Employment understood our needs perfectly and delivered exceptional candidates in record time. Their professionalism and dedication are second to none.", name: "Jane Doe", title: "Director of HR", company: "Innovatech Solutions" },
    { quote: "As a candidate, the process was seamless and transparent. The team at Prohire was supportive and truly advocated for me. I couldn't be happier in my new role.", name: "John Smith", title: "Senior Frontend Engineer", company: "Innovatech Solutions" },
    { quote: "They are true partners in talent acquisition. Their market insight and vast network have been invaluable to our company's growth.", name: "Emily White", title: "VP of Engineering", company: "Future Forward" }
];

export const TEAM_MEMBERS: TeamMember[] = [
    { name: "Jessica Chen", role: "Founder & CEO", imageUrl: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=388&q=80" },
    { name: "Michael Brown", role: "Head of Talent Acquisition", imageUrl: "https://images.unsplash.com/photo-1560250097-0b93528c311a?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=387&q=80" },
    { name: "David Reid", role: "Lead Client Strategist", imageUrl: "https://images.unsplash.com/photo-1699470397651-b0d0c4421ccb?q=80&w=465&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" },
    { name: "Maria Garcia", role: "Senior Recruiter", imageUrl: "https://images.unsplash.com/photo-1697898109582-40f15c65f174?q=80&w=387&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" }
];
