"use client";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";

import { liftCardSx } from "../styles";

type ChartCardProps = {
  kicker: string;
  title: string;
  description: string;
  note: string | null;
  children: ReactNode;
};

export default function ChartCard({ kicker, title, description, note, children }: ChartCardProps) {
  return (
    <Card variant="outlined" sx={liftCardSx()}>
      <CardContent sx={{ display: "flex", flexDirection: "column", gap: 2.5, height: "100%", p: 2.5, "&:last-child": { pb: 2.5 } }}>
        <Box>
          <Typography sx={{ color: "text.secondary", fontSize: 11, fontWeight: 800, letterSpacing: "0.14em" }}>
            {kicker}
          </Typography>
          <Typography
            component="h2"
            sx={{
              fontSize: { xs: 22, sm: 26 },
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.1,
              mt: 1,
              textTransform: "uppercase",
            }}
          >
            {title}
          </Typography>
          <Typography sx={{ color: "text.secondary", fontSize: 14, mt: 1.25 }}>{description}</Typography>
        </Box>
        {children}
        {note ? (
          <Typography sx={{ color: "text.secondary", fontSize: 12, fontWeight: 700, letterSpacing: "0.04em" }}>
            {note}
          </Typography>
        ) : null}
      </CardContent>
    </Card>
  );
}
