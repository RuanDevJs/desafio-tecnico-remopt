"use client";

import type { SvgIconComponent } from "@mui/icons-material";
import { CalendarMonth, EventAvailable, WorkspacePremium } from "@mui/icons-material";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";

import { colors } from "@/colors";
import { liftCardSx } from "@/components/admin/styles";

type EducationCardProps = {
  institution: string;
  formation: string;
  icon: SvgIconComponent;
  period?: string;
  status?: string;
  completion?: string;
  certification?: string;
};

export default function EducationCard({
  institution,
  formation,
  icon: Icon,
  period,
  status,
  completion,
  certification,
}: EducationCardProps) {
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
        <Stack direction="row" spacing={1.5} sx={{ alignItems: "flex-start", justifyContent: "space-between" }}>
          <Box
            sx={{
              alignItems: "center",
              bgcolor: colors.mint,
              border: `1.5px solid ${colors.ink}`,
              display: "flex",
              flexShrink: 0,
              height: 46,
              justifyContent: "center",
              width: 46,
            }}
          >
            <Icon />
          </Box>

          {status ? (
            <Box sx={{ bgcolor: colors.mint, px: 1, py: 0.5, width: "fit-content" }}>
              <Typography sx={{ fontSize: 11, fontWeight: 800, letterSpacing: "0.1em" }}>{status}</Typography>
            </Box>
          ) : null}
        </Stack>

        <Box>
          <Typography
            component="h2"
            sx={{
              fontSize: { xs: 22, sm: 26 },
              fontWeight: 800,
              letterSpacing: "-0.03em",
              lineHeight: 1.05,
              textTransform: "uppercase",
            }}
          >
            {institution}
          </Typography>
          <Typography sx={{ fontSize: 16, lineHeight: 1.45, mt: 1.25 }}>{formation}</Typography>
        </Box>

        <Stack spacing={1.75} sx={{ mt: "auto" }}>
          {period ? <Detail icon={<CalendarMonth sx={{ fontSize: 18 }} />} label="Período" value={period} /> : null}
          {completion ? (
            <Detail icon={<EventAvailable sx={{ fontSize: 18 }} />} label="Conclusão prevista" value={completion} />
          ) : null}
          {certification ? (
            <Detail icon={<WorkspacePremium sx={{ fontSize: 18 }} />} label="Certificação" value={certification} />
          ) : null}
        </Stack>
      </CardContent>
    </Card>
  );
}

function Detail({ icon, label, value }: { icon: ReactNode; label: string; value: string }) {
  return (
    <Stack direction="row" spacing={1.25} sx={{ alignItems: "flex-start" }}>
      <Box sx={{ color: colors.ink, mt: "2px" }}>{icon}</Box>
      <Box>
        <Typography sx={{ color: "text.secondary", fontSize: 11, fontWeight: 800, letterSpacing: "0.12em" }}>
          {label.toUpperCase()}
        </Typography>
        <Typography sx={{ fontSize: 15, fontWeight: 700, lineHeight: 1.35, mt: 0.35 }}>{value}</Typography>
      </Box>
    </Stack>
  );
}
