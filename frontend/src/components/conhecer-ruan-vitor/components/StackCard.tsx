"use client";

import type { SvgIconComponent } from "@mui/icons-material";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Chip from "@mui/material/Chip";
import Typography from "@mui/material/Typography";

import { colors } from "@/colors";
import { liftCardSx } from "@/components/admin/styles";

type StackCardProps = {
  title: string;
  index: string;
  icon: SvgIconComponent;
  technologies: string[];
};

export default function StackCard({ title, index, icon: Icon, technologies }: StackCardProps) {
  return (
    <Card variant="outlined" sx={liftCardSx()}>
      <CardContent
        sx={{
          display: "flex",
          flexDirection: "column",
          gap: 2.5,
          height: "100%",
          p: 2.5,
          "&:last-child": { pb: 2.5 },
        }}
      >
        <Box sx={{ alignItems: "center", display: "flex", justifyContent: "space-between" }}>
          <Box
            sx={{
              alignItems: "center",
              bgcolor: colors.mint,
              border: `1.5px solid ${colors.ink}`,
              display: "flex",
              height: 46,
              justifyContent: "center",
              width: 46,
            }}
          >
            <Icon />
          </Box>
          <Typography sx={{ color: "text.secondary", fontSize: 12, fontWeight: 700, letterSpacing: "0.12em" }}>
            {index}
          </Typography>
        </Box>

        <Typography
          component="h2"
          sx={{
            fontSize: { xs: 26, sm: 30 },
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 1,
            textTransform: "uppercase",
          }}
        >
          {title}
        </Typography>

        <Box sx={{ display: "flex", flexWrap: "wrap", gap: 1 }}>
          {technologies.map((technology) => (
            <Chip
              key={technology}
              label={technology}
              variant="outlined"
              sx={{
                borderColor: colors.ink,
                borderRadius: 0,
                color: colors.ink,
                fontSize: 12,
                fontWeight: 700,
                height: 32,
                transition: "background-color 0.15s ease",
                "&:hover": {
                  bgcolor: colors.mint,
                },
                "& .MuiChip-label": {
                  px: 1.25,
                },
              }}
            />
          ))}
        </Box>
      </CardContent>
    </Card>
  );
}
