import { ValidCategory, ValidExpType, ValidSkills } from "./constants";

interface PagesInfoInterface {
  title: string;
  imgArr: string[];
  description?: string;
}

interface DescriptionDetailsInterface {
  paragraphs: string[];
  bullets: string[];
}

export interface ProjectInterface {
  id: string;
  type: ValidExpType;
  companyName: string;
  category: ValidCategory[];
  shortDescription: string;
  websiteLink?: string;
  githubLink?: string;
  techStack: ValidSkills[];
  startDate: Date;
  endDate: Date;
  companyLogoImg: any;
  descriptionDetails: DescriptionDetailsInterface;
  pagesInfoArr: PagesInfoInterface[];
}

export const Projects: ProjectInterface[] = [
  {
    id: "ecommerce-analysis",
    companyName: "University Project",
    type: "Personal",
    category: ["Data Analysis", "Business Intelligence"],
    shortDescription:
      "Analyzed e-commerce sales data to identify customer purchasing patterns and optimize inventory management.",
    githubLink: "https://github.com/cerenbulut/ecommerce-analysis",
    techStack: ["Python", "Pandas", "Tableau", "SQL"],
    startDate: new Date("2023-09-01"),
    endDate: new Date("2023-12-01"),
    companyLogoImg: "/logo.png",
    pagesInfoArr: [
      {
        title: "Sales Dashboard",
        description: "Interactive dashboard showing sales trends over time",
        imgArr: ["/logo.png"],
      },
      {
        title: "Customer Segmentation",
        description: "Analysis of customer segments based on purchasing behavior",
        imgArr: ["/logo.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "This project involved analyzing a large dataset of e-commerce sales transactions to gain insights into customer behavior and sales performance.",
        "I used Python and Pandas for data cleaning and manipulation, and Tableau for creating interactive visualizations.",
        "The analysis revealed key trends in customer purchasing patterns, which were used to recommend strategies for inventory optimization and targeted marketing campaigns.",
      ],
      bullets: [
        "Cleaned and preprocessed a dataset of over 100,000 transactions.",
        "Created interactive dashboards in Tableau to visualize sales trends and customer segments.",
        "Identified top-selling products and underperforming categories.",
        "Provided actionable recommendations to improve inventory turnover and increase sales.",
      ],
    },
  },
  {
    id: "inventory-system",
    companyName: "University Project",
    type: "Personal",
    category: ["Web Dev", "Backend"],
    shortDescription:
      "Designed and implemented a basic inventory management system for a small retail business.",
    githubLink: "https://github.com/cerenbulut/inventory-system",
    techStack: ["Python", "SQL", "HTML 5", "CSS 3"],
    startDate: new Date("2023-01-01"),
    endDate: new Date("2023-05-01"),
    companyLogoImg: "/logo.png",
    pagesInfoArr: [
      {
        title: "Dashboard",
        description: "Main dashboard for tracking inventory levels",
        imgArr: ["/logo.png"],
      },
      {
        title: "Add Item",
        description: "Form for adding new items to the inventory",
        imgArr: ["/logo.png"],
      },
    ],
    descriptionDetails: {
      paragraphs: [
        "The Inventory Management System was designed to help a small retail business track their stock levels and manage orders efficiently.",
        "The system was built using Python and SQL, with a simple web interface for easy access.",
        "It features real-time inventory tracking, low stock alerts, and order management capabilities.",
      ],
      bullets: [
        "Designed the database schema for storing inventory and order data.",
        "Implemented the backend logic using Python and SQL.",
        "Created a user-friendly web interface using HTML and CSS.",
        "Added features for generating inventory reports and tracking sales history.",
      ],
    },
  },
];

export const featuredProjects = Projects.slice(0, 3);
