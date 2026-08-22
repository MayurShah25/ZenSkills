export type Domain = 
  | 'Data & Analytics'
  | 'Development'
  | 'Cloud & DevOps'
  | 'Cybersecurity'
  | 'Mobile Development'
  | 'Design'
  | 'Emerging Tech'
  | 'Mechanical'
  | 'Civil';

export type PricingTier = 'standard' | 'premium';

export interface Program {
  id: string;
  title: string;
  domain: Domain;
  description: string;
  features: string[];
  tier: PricingTier;
}

export const programs: Program[] = [
  // Data & Analytics
  { id: 'data-analytics', title: 'Data Analytics & BI', domain: 'Data & Analytics', description: 'Master data analysis, visualization, and business intelligence tools.', features: ['Excel, SQL, PowerBI', 'Data Visualization', 'Capstone Project'], tier: 'standard' },
  { id: 'ai-ml', title: 'Artificial Intelligence & ML', domain: 'Data & Analytics', description: 'Deep dive into machine learning algorithms and AI applications.', features: ['Python, scikit-learn', 'Neural Networks', 'Real-world AI Projects'], tier: 'premium' },
  { id: 'data-science', title: 'Data Science', domain: 'Data & Analytics', description: 'Comprehensive program covering statistical analysis to deep learning.', features: ['Python, R', 'Predictive Modeling', 'Big Data Basics'], tier: 'premium' },
  { id: 'data-engineering', title: 'Data Engineering', domain: 'Data & Analytics', description: 'Build scalable data pipelines and architecture.', features: ['Hadoop, Spark', 'ETL Processes', 'Cloud Data Warehousing'], tier: 'premium' },
  
  // Development
  { id: 'mern-stack', title: 'MERN Stack Development', domain: 'Development', description: 'Build full-stack web applications using MongoDB, Express, React, and Node.js.', features: ['React.js, Node.js', 'REST APIs', 'Database Management'], tier: 'premium' },
  { id: 'full-stack', title: 'Full Stack Web Development', domain: 'Development', description: 'End-to-end web development mastering frontend and backend.', features: ['HTML/CSS/JS', 'Backend Frameworks', 'Deployment'], tier: 'standard' },
  { id: 'python-full-stack', title: 'Python Full Stack', domain: 'Development', description: 'Web development using Python, Django, and frontend technologies.', features: ['Django, Flask', 'PostgreSQL', 'API Integration'], tier: 'standard' },
  { id: 'java-full-stack', title: 'Java Full Stack', domain: 'Development', description: 'Enterprise-grade full-stack development with Java and Spring Boot.', features: ['Java, Spring Boot', 'Microservices', 'Frontend Integration'], tier: 'premium' },
  { id: 'frontend-dev', title: 'Frontend Development', domain: 'Development', description: 'Create stunning user interfaces and experiences.', features: ['React, Vue', 'Responsive Design', 'State Management'], tier: 'standard' },
  { id: 'backend-dev', title: 'Backend Development', domain: 'Development', description: 'Build robust server-side logic and databases.', features: ['Node.js, Go', 'System Design', 'Security'], tier: 'standard' },

  // Cloud & DevOps
  { id: 'cloud-computing', title: 'Cloud Computing', domain: 'Cloud & DevOps', description: 'Master cloud infrastructure on AWS, Azure, or GCP.', features: ['AWS / Azure', 'Serverless', 'Cloud Architecture'], tier: 'standard' },
  { id: 'devops', title: 'DevOps Engineering', domain: 'Cloud & DevOps', description: 'Streamline software delivery with CI/CD and automation.', features: ['Docker, Kubernetes', 'Jenkins, GitLab CI', 'Infrastructure as Code'], tier: 'premium' },
  { id: 'aws-solutions', title: 'AWS Solutions Architect', domain: 'Cloud & DevOps', description: 'Design and deploy scalable systems on AWS.', features: ['EC2, S3, RDS', 'VPC, IAM', 'Cost Optimization'], tier: 'premium' },

  // Cybersecurity
  { id: 'cybersecurity', title: 'Cybersecurity', domain: 'Cybersecurity', description: 'Protect systems and networks from digital attacks.', features: ['Network Security', 'Ethical Hacking', 'Risk Management'], tier: 'standard' },
  { id: 'ethical-hacking', title: 'Ethical Hacking', domain: 'Cybersecurity', description: 'Learn to find and fix security vulnerabilities.', features: ['Penetration Testing', 'Vulnerability Assessment', 'Security Tools'], tier: 'premium' },

  // Mobile Development
  { id: 'android-dev', title: 'Android App Development', domain: 'Mobile Development', description: 'Build native Android apps using Kotlin or Java.', features: ['Kotlin / Java', 'Android Studio', 'Play Store Deployment'], tier: 'standard' },
  { id: 'ios-dev', title: 'iOS App Development', domain: 'Mobile Development', description: 'Create sleek apps for the Apple ecosystem using Swift.', features: ['Swift, SwiftUI', 'CoreData', 'App Store Guidelines'], tier: 'premium' },
  { id: 'react-native', title: 'Cross-Platform Mobile Dev', domain: 'Mobile Development', description: 'Build apps for iOS and Android with React Native or Flutter.', features: ['React Native / Flutter', 'Mobile UI/UX', 'Native APIs'], tier: 'standard' },

  // Design
  { id: 'ui-ux', title: 'UI/UX Design', domain: 'Design', description: 'Design intuitive and beautiful user experiences.', features: ['Figma, Adobe XD', 'User Research', 'Prototyping'], tier: 'standard' },
  { id: 'web-design', title: 'Web Designing', domain: 'Design', description: 'Master the art of creating visually appealing websites.', features: ['HTML, CSS', 'Typography', 'Color Theory'], tier: 'standard' },
  { id: 'graphic-design', title: 'Graphic Design', domain: 'Design', description: 'Create stunning visuals for digital and print media.', features: ['Photoshop, Illustrator', 'Branding', 'Layout Design'], tier: 'standard' },

  // Emerging Tech
  { id: 'drone-tech', title: 'Drone Technology', domain: 'Emerging Tech', description: 'Learn the mechanics and software behind UAVs.', features: ['Flight Dynamics', 'Drone Programming', 'Sensors Integration'], tier: 'premium' },
  { id: 'ev-tech', title: 'Electric Vehicles (EV)', domain: 'Emerging Tech', description: 'Dive into the future of transportation.', features: ['Battery Tech', 'Powertrains', 'BMS'], tier: 'standard' },
  { id: 'robotics', title: 'Robotics', domain: 'Emerging Tech', description: 'Design, build, and program autonomous robots.', features: ['ROS', 'Kinematics', 'Microcontrollers'], tier: 'premium' },
  { id: 'vlsi', title: 'VLSI Design', domain: 'Emerging Tech', description: 'Design complex integrated circuits.', features: ['Verilog / VHDL', 'ASIC Design flow', 'FPGA'], tier: 'premium' },
  { id: 'iot', title: 'Internet of Things (IoT)', domain: 'Emerging Tech', description: 'Connect the physical world with the digital.', features: ['Arduino, Raspberry Pi', 'MQTT', 'Edge Computing'], tier: 'standard' },

  // Mechanical
  { id: 'mech-cad', title: 'Mechanical CAD', domain: 'Mechanical', description: 'Computer-aided design for mechanical engineering.', features: ['2D Drafting', '3D Modeling', 'Assembly'], tier: 'standard' },
  { id: 'solidworks', title: 'SolidWorks', domain: 'Mechanical', description: 'Master parametric 3D modeling.', features: ['Part Modeling', 'Simulations', 'Drafting'], tier: 'standard' },
  { id: 'catia', title: 'CATIA', domain: 'Mechanical', description: 'Advanced surface modeling and product design.', features: ['Surface Design', 'Aerospace CAD', 'Generative Shape Design'], tier: 'premium' },

  // Civil
  { id: 'civil-cad', title: 'AutoCAD Civil', domain: 'Civil', description: 'Drafting and design for civil engineers.', features: ['Floor Plans', 'Elevations', 'Site Layouts'], tier: 'standard' },
  { id: 'bim', title: 'BIM & Revit', domain: 'Civil', description: 'Building Information Modeling for modern construction.', features: ['3D BIM', 'Clash Detection', 'Scheduling'], tier: 'premium' },
  { id: 'staad-pro', title: 'STAAD Pro', domain: 'Civil', description: 'Structural analysis and design software.', features: ['Structural Modeling', 'Load Analysis', 'RC Design'], tier: 'premium' },
];
