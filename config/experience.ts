import { ValidSkills } from "./constants";

export interface ExperienceInterface {
  id: string;
  position: string;
  company: string;
  location: string;
  startDate: Date;
  endDate: Date | "Present";
  description: string[];
  achievements: string[];
  skills: ValidSkills[];
  companyUrl?: string;
  logo?: string;
}

export const experiences: ExperienceInterface[] = [
  {
    id: "tech-solutions",
    position: "Business Analyst Intern",
    company: "Tech Solutions Inc.",
    location: "Istanbul, Turkey",
    startDate: new Date("2024-06-01"),
    endDate: "Present",
    description: [
      "Analyzing business requirements and translating them into technical specifications.",
      "Assisting in the implementation of a new CRM system.",
      "Creating data visualization dashboards using Tableau to track key performance indicators.",
    ],
    achievements: [
      "Identified process inefficiencies that led to a 15% reduction in operational costs.",
      "Created a comprehensive user manual for the new CRM system, facilitating smooth adoption.",
      "Developed automated reports that saved the team 5 hours of manual work per week.",
    ],
    skills: ["SQL", "Tableau", "Business Analysis", "Jira", "Excel"],
    companyUrl: "https://example.com",
    logo: "/logo.png",
  },
  {
    id: "data-corp",
    position: "Data Analyst Intern",
    company: "Data Corp",
    location: "Ankara, Turkey",
    startDate: new Date("2023-06-01"),
    endDate: new Date("2023-09-01"),
    description: [
      "Cleaned and analyzed large datasets to identify trends and patterns.",
      "Collaborated with the marketing team to optimize ad campaigns based on data insights.",
      "Automated data collection processes using Python scripts.",
    ],
    achievements: [
      "Improved data accuracy by 20% through rigorous data cleaning and validation.",
      "Provided actionable insights that increased marketing ROI by 10%.",
      "Built a predictive model to forecast sales trends with 85% accuracy.",
    ],
    skills: ["Python", "Pandas", "Data Analysis", "SQL", "PowerBI"],
    companyUrl: "https://example.com",
    logo: "/logo.png",
  },
];
