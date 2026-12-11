"use client";

import { AccountBalance, School, type SvgIconComponent, Translate } from "@mui/icons-material";
import Grid from "@mui/material/Grid";
import Typography from "@mui/material/Typography";

import EducationCard from "../components/EducationCard";

type Formation = {
  institution: string;
  formation: string;
  icon: SvgIconComponent;
  period?: string;
  status?: string;
  completion?: string;
  certification?: string;
};

const formations: Formation[] = [
  {
    formation: "Ensino Médio Técnico em Redes de Computadores.",
    icon: School,
    institution: "Colégio COTEMIG",
    period: "Janeiro de 2020 a Dezembro de 2021.",
  },
  {
    completion: "Dezembro de 2027.",
    formation: "Engenharia de Software ON (EAD).",
    icon: AccountBalance,
    institution: "FIAP",
    period: "Janeiro de 2024 a Dezembro de 2027.",
    status: "EM ANDAMENTO",
  },
  {
    formation: "Curso de Inglês do Básico ao Avançado.",
    icon: Translate,
    institution: "Number One",
    period: "Janeiro de 2018 a Dezembro de 2020.",
  },
  {
    certification: "Certificate of Accomplishment.",
    formation: "Curso de Inglês com professores nativos.",
    icon: Translate,
    institution: "Cambly",
  },
];

export default function MyEducation() {
  return (
    <>
      <Typography sx={{ color: "text.secondary", fontSize: 16, maxWidth: 640, mb: 3 }}>
        Formação acadêmica e cursos complementares.
      </Typography>

      <Grid container spacing={2.5}>
        {formations.map((formation) => (
          <Grid key={formation.institution} size={{ xs: 12, md: 6 }}>
            <EducationCard {...formation} />
          </Grid>
        ))}
      </Grid>
    </>
  );
}
