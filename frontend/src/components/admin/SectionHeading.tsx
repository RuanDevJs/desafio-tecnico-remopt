"use client";

import Box from "@mui/material/Box";
import Divider from "@mui/material/Divider";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import { colors } from "@/colors";

type SectionHeadingProps = {
  id: string;
  title: string;
  description: string;
  badge: string | null;
};

export default function SectionHeading({ id, title, description, badge }: SectionHeadingProps) {
  return (
    <Box sx={{ mb: 3 }}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={2}
        sx={{ alignItems: { sm: "flex-end" }, justifyContent: "space-between" }}
      >
        <Typography
          component="h1"
          id={id}
          sx={{
            fontSize: { xs: 36, sm: 46, md: 56 },
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 0.96,
            textTransform: "uppercase",
          }}
        >
          {title}
        </Typography>

        {badge ? (
          <Box sx={{ bgcolor: colors.mint, px: 1.5, py: 0.75, width: "fit-content" }}>
            <Typography sx={{ fontSize: 14, fontWeight: 700, letterSpacing: "0.08em" }}>{badge}</Typography>
          </Box>
        ) : null}
      </Stack>

      <Typography sx={{ color: "text.secondary", fontSize: 16, maxWidth: 680, mt: 2 }}>{description}</Typography>

      <Divider sx={{ borderBottomWidth: 2, borderColor: colors.ink, mt: 2.5 }} />
    </Box>
  );
}

type AdminSubheadingProps = {
  title: string;
  description: string;
  badge: string | null;
};

export function AdminSubheading({ title, description, badge }: AdminSubheadingProps) {
  return (
    <Stack
      direction={{ xs: "column", sm: "row" }}
      spacing={2}
      sx={{ alignItems: { sm: "flex-end" }, justifyContent: "space-between" }}
    >
      <Box>
        <Typography
          component="h2"
          sx={{
            fontSize: { xs: 26, sm: 32 },
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 1,
            textTransform: "uppercase",
          }}
        >
          {title}
        </Typography>
        <Typography sx={{ color: "text.secondary", fontSize: 14, maxWidth: 560, mt: 1.25 }}>{description}</Typography>
      </Box>

      {badge ? (
        <Box sx={{ bgcolor: colors.mint, px: 1.5, py: 0.75, width: "fit-content" }}>
          <Typography sx={{ fontSize: 14, fontWeight: 700, letterSpacing: "0.08em" }}>{badge}</Typography>
        </Box>
      ) : null}
    </Stack>
  );
}
