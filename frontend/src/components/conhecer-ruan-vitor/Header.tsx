"use client";

import { Article, GitHub, Language, LinkedIn, OndemandVideo } from "@mui/icons-material";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";

import { colors } from "@/colors";

const links: { href: string; label: string; icon: ReactNode }[] = [
  {
    href: "https://github.com/RuanDevJs",
    icon: <GitHub />,
    label: "CONHECER MEU GITHUB",
  },
  {
    href: "https://www.linkedin.com/in/ruanvitorelpidio",
    icon: <LinkedIn />,
    label: "CONECTAR NO LINKEDIN",
  },
  {
    href: "https://ruandevjs.github.io/portfolio/",
    icon: <Language />,
    label: "VISITAR MEU PORTFÓLIO",
  },
  {
    href: "https://dev.to/ruanvitor",
    icon: <Article />,
    label: "CONHECER MEU BLOG",
  },
  {
    href: "#",
    icon: <OndemandVideo />,
    label: "VÍDEO DE APRESENTAÇÃO",
  },
];

export default function AboutHeader() {
  return (
    <Box component="header">
      <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 2.5 }}>
        <Box sx={{ bgcolor: colors.stock, flexShrink: 0, height: 12, width: 12 }} />
        <Typography sx={{ color: colors.stock, fontSize: 12, fontWeight: 800, letterSpacing: "0.16em" }}>
          APRESENTAÇÃO / RUAN VITOR
        </Typography>
      </Stack>

      <Typography
        component="h1"
        sx={{
          fontSize: { xs: "3.6rem", sm: "5.75rem", md: "7.5rem" },
          fontWeight: 700,
          letterSpacing: "-0.055em",
          lineHeight: 0.9,
        }}
      >
        Muito
        <br />
        <Box
          component="span"
          sx={{
            bgcolor: colors.mint,
            display: "inline-block",
            lineHeight: 0.92,
            mt: "0.08em",
            px: { xs: 0.75, md: 1.25 },
          }}
        >
          Prazer
        </Box>
      </Typography>

      <Typography
        sx={{
          color: "text.secondary",
          fontSize: { xs: 16, md: 18 },
          lineHeight: 1.5,
          maxWidth: 520,
          mt: 3,
        }}
      >
        Trajetória, formações acadêmicas e competências técnicas.
      </Typography>

      <Stack
        component="nav"
        aria-label="Links profissionais"
        direction="row"
        sx={{ flexWrap: "wrap", gap: 2, mt: { xs: 3.5, md: 4.5 } }}
      >
        {links.map((link) => {
          const external = link.href.startsWith("http");

          return (
            <Button
              key={link.label}
              component="a"
              href={link.href}
              target={external ? "_blank" : undefined}
              rel={external ? "noopener noreferrer" : undefined}
              variant="outlined"
              startIcon={link.icon}
              onClick={
                external
                  ? undefined
                  : (event) => {
                      event.preventDefault();
                    }
              }
              sx={{
                borderColor: colors.ink,
                borderWidth: 2,
                boxShadow: "4px 4px 0 #141414",
                color: colors.ink,
                flex: { xs: "1 1 100%", sm: "0 1 auto" },
                fontSize: 12,
                fontWeight: 800,
                justifyContent: "flex-start",
                letterSpacing: "0.06em",
                px: 2,
                py: 1.25,
                transition: "transform 0.15s ease, box-shadow 0.15s ease, background-color 0.15s ease",
                whiteSpace: "nowrap",
                "&:hover": {
                  bgcolor: colors.mint,
                  borderColor: colors.ink,
                  borderWidth: 2,
                  boxShadow: "6px 6px 0 #141414",
                  transform: "translate3d(-1px, -1px, 0)",
                },
                "&:focus-visible": {
                  bgcolor: colors.mint,
                  outline: `2px solid ${colors.ink}`,
                  outlineOffset: 3,
                },
              }}
            >
              {link.label}
            </Button>
          );
        })}
      </Stack>
    </Box>
  );
}
