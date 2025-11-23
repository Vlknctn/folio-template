import { Icons } from "@/components/common/icons";

export interface skillsInterface {
  name: string;
  description: string;
  rating: number;
  icon: any;
}

export const skillsUnsorted: skillsInterface[] = [
  {
    name: "SQL",
    description:
      "Manage and query relational databases for data analysis and reporting.",
    rating: 5,
    icon: Icons.mysql,
  },
  {
    name: "Python",
    description:
      "Analyze data, automate tasks, and build predictive models.",
    rating: 5,
    icon: Icons.python,
  },
  {
    name: "Tableau",
    description:
      "Create interactive dashboards and visualizations to communicate insights.",
    rating: 5,
    icon: Icons.html5, // Using HTML5 icon as placeholder if Tableau icon is missing
  },
  {
    name: "Business Analysis",
    description:
      "Identify business needs and determine solutions to business problems.",
    rating: 5,
    icon: Icons.javascript, // Placeholder
  },
  {
    name: "Jira",
    description:
      "Manage projects and track issues in an agile environment.",
    rating: 4,
    icon: Icons.gitHub, // Placeholder
  },
  {
    name: "Excel",
    description:
      "Perform data analysis and create reports using advanced functions.",
    rating: 5,
    icon: Icons.css3, // Placeholder
  },
  {
    name: "PowerBI",
    description:
      "Transform data into rich visuals for business intelligence.",
    rating: 4,
    icon: Icons.html5, // Placeholder
  },
  {
    name: "HTML 5",
    description:
      "Structure web content beautifully with the latest version of HyperText Markup Language.",
    rating: 4,
    icon: Icons.html5,
  },
  {
    name: "CSS 3",
    description:
      "Style web pages creatively with the latest iteration of Cascading Style Sheets.",
    rating: 4,
    icon: Icons.css3,
  },
  {
    name: "Javascript",
    description:
      "Create interactive and dynamic web experiences with the versatile scripting language.",
    rating: 3,
    icon: Icons.javascript,
  },
];

export const skills = skillsUnsorted
  .slice()
  .sort((a, b) => b.rating - a.rating);

export const featuredSkills = skills.slice(0, 6);
