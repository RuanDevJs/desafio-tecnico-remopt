"use client";

import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Image from "next/image";

import { colors } from "@/colors";

const paragraphs = [
  "Em 2021, concluí o Técnico em Redes pelo COTEMIG, onde construí uma base prática em HTML, CSS e JavaScript, além de PHP e MySQL. Também desenvolvi projetos com React.js, React Native e aplicações desktop em C#.",
  "Comecei como estagiário na Verticis Webstudio, com WordPress, PHP e JavaScript. Na sequência, atuei por 1 ano e 8 meses como Desenvolvedor Front-End Júnior na Speedio, com Vue.js, TypeScript, Node.js, Ruby on Rails e Cypress.",
  "Na Voicer, trabalhei por 11 meses como Desenvolvedor Front-End, contribuindo para novas funcionalidades e para a migração da aplicação de React.js para Next.js, com React, Next.js, PrimeReact e Tailwind CSS. No back-end, mantive e refatorei APIs REST em Rust.",
  "Tenho inglês avançado, com Certificate of Accomplishment pela Cambly. Busco oportunidades como Desenvolvedor Front-End, com foco em React e React Native. Sou reconhecido pela comunicação eficaz, pelo senso de responsabilidade, pela proatividade e pelo domínio de TypeScript.",
];

export default function MyStory() {
  return (
    <Grid container spacing={{ xs: 4, md: 6 }} sx={{ alignItems: { md: "center" } }}>
      <Grid size={{ xs: 12, md: 5 }}>
        <Box
          component="figure"
          sx={{
            border: `2px solid ${colors.ink}`,
            boxShadow: { xs: `8px 8px 0 ${colors.ink}`, md: `14px 14px 0 ${colors.ink}` },
            m: 0,
            maxWidth: { xs: 460, md: "none" },
            overflow: "hidden",
            transition: "transform 0.18s ease, box-shadow 0.18s ease",
            "@media (hover: hover)": {
              "&:hover": {
                boxShadow: { xs: `10px 10px 0 ${colors.mint}`, md: `18px 18px 0 ${colors.mint}` },
                transform: "translate3d(-2px, -2px, 0)",
              },
            },
          }}
        >
          <Image
            src="/picture.png"
            alt="Retrato de Ruan Vitor"
            width={960}
            height={1280}
            sizes="(max-width: 900px) 90vw, 460px"
            style={{ display: "block", height: "auto", width: "100%" }}
          />
          <Box sx={{ bgcolor: colors.ink, color: colors.page, px: 2, py: 1.5 }}>
            <Typography sx={{ fontSize: 13, fontWeight: 800, letterSpacing: "0.16em" }}>RUAN VITOR</Typography>
            <Typography sx={{ fontSize: 13, fontWeight: 500, mt: 0.35, opacity: 0.82 }}>
              Desenvolvedor Front-End
            </Typography>
          </Box>
        </Box>
      </Grid>

      <Grid size={{ xs: 12, md: 7 }}>
        <Stack spacing={2.25}>
          {paragraphs.map((paragraph) => (
            <Typography
              key={paragraph}
              component="p"
              sx={{ fontSize: { xs: 16, md: 17 }, lineHeight: 1.65, m: 0 }}
            >
              {paragraph}
            </Typography>
          ))}
        </Stack>
      </Grid>
    </Grid>
  );
}
