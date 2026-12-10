import type { ExperienceEntry } from "@/types";

export const experience: ExperienceEntry[] = [
  {
    id: "livewire",
    org: "LIVEWIRE India",
    discipline: "software",
    label: "Software",
    location: "Bengaluru, India",
    roles: [
      {
        title: "Software Developer",
        type: "Internship",
        period: "July 2018 – August 2018",
        start: "2018-07",
        end: "2018-08",
        bullets: [
          "Learned software architecture and development fundamentals.",
          "Worked on responsive web applications using CSS, JavaScript, Tailwind CSS, and Bootstrap.",
          "Used Git and GitHub.",
        ],
      },
    ],
  },
  {
    id: "enter-soft-inside",
    org: "Enter Soft Inside",
    discipline: "software",
    label: "Software",
    location: "Kathmandu, Nepal · Remote",
    roles: [
      {
        title: "Frontend Developer",
        type: "Full-time",
        period: "November 2019 – August 2021",
        start: "2019-11",
        end: "2021-08",
        bullets: [
          "Designed and developed responsive web interfaces using Figma, React.js, and Next.js.",
          "Built reusable components.",
          "Used Jest for testing.",
          "Managed state with Context API.",
          "Implemented real-time notifications using Socket.IO.",
          "Worked with AWS, Docker, Nginx, CloudFront, S3, EC2, and RDS.",
        ],
      },
    ],
  },
  {
    id: "lambton",
    org: "Lambton College",
    discipline: "education",
    label: "Study",
    location: "Mississauga, Ontario",
    roles: [
      {
        title: "Postgraduate Certificate",
        period: "May 2022 – December 2023",
        start: "2022-05",
        end: "2023-12",
        bullets: ["Computer Software and Database Development."],
      },
    ],
  },
  {
    id: "queens",
    org: "Queen's College of Business, Technology & Public Safety",
    discipline: "software",
    label: "Software",
    location: "Mississauga, Ontario",
    roles: [
      {
        title: "Full Stack Developer",
        type: "Internship",
        period: "September 2023 – December 2023",
        start: "2023-09",
        end: "2023-12",
        bullets: [],
      },
      {
        title: "Full Stack Developer",
        type: "Permanent Full-time",
        period: "December 2023 – May 2024",
        start: "2023-12",
        end: "2024-05",
        bullets: [
          "Developed and maintained full-stack applications using React.js, Next.js, Node.js, Express.js, and MongoDB.",
          "Implemented REST APIs and JWT authentication.",
          "Used Redux for state management.",
          "Worked with Docker, AWS, and Nginx.",
          "Participated in Agile/Scrum development workflows.",
        ],
      },
    ],
  },
  {
    id: "amin",
    org: "Amin Trades and Services",
    discipline: "hvac",
    label: "HVAC",
    location: "Sault Ste. Marie, Ontario",
    roles: [
      {
        title: "Field Technician",
        period: "November 2024 – April 2026",
        start: "2024-11",
        end: "2026-04",
        bullets: [
          "Installed and replaced residential hot water tanks.",
          "Prepared sites and removed existing equipment.",
          "Completed equipment installation and connections.",
          "Verified equipment operation.",
        ],
      },
      {
        title: "Gas Technician",
        period: "April 2026 – August 2026",
        start: "2026-04",
        end: "2026-08",
        bullets: [
          "Assisted with residential gas furnace installation, servicing, and troubleshooting.",
          "Diagnosed heating system issues and assisted with identifying and replacing faulty components.",
          "Installed and replaced thermostats.",
          "Assisted with residential heat pump and air-conditioning servicing.",
          "Performed equipment operational checks and followed applicable safety procedures.",
        ],
      },
    ],
  },
];
