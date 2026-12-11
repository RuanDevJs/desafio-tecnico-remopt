"use client";

import { Hub, Storage, Web } from "@mui/icons-material";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";

import StackCard from "../components/StackCard";

const stacks = [
  {
    icon: Web,
    index: "01",
    technologies: [
      "React.js",
      "Next.js",
      "TypeScript",
      "JavaScript (ES6+)",
      "HTML5",
      "CSS3",
      "Tailwind CSS",
      "Styled Components",
      "PrimeReact",
    ],
    title: "Front-End",
  },
  {
    icon: Hub,
    index: "02",
    technologies: ["Cypress", "Vitest", "Git", "GitHub", "Figma", "Firebase", "Docker"],
    title: "Ecossistema",
  },
  {
    icon: Storage,
    index: "03",
    technologies: [
      "Node.js",
      "Express",
      "Fastify",
      "Java",
      "Spring Boot",
      "MySQL",
      "PostgreSQL",
      "MongoDB",
      "ORMs",
      "APIs REST",
    ],
    title: "Back-End",
  },
];

export default function MyStacks() {
  return (
    <>
      <Typography sx={{ color: "text.secondary", fontSize: 16, maxWidth: 640, mb: 3 }}>
        Principais competências técnicas.
      </Typography>

      <Grid container spacing={2.5}>
        {stacks.map((stack) => (
          <Grid key={stack.title} size={{ xs: 12, md: 4 }}>
            <StackCard {...stack} />
          </Grid>
        ))}
      </Grid>
    </>
  );
}
