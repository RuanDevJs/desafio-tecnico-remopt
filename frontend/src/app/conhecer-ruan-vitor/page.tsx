import Box from "@mui/material/Box";
import type { Metadata } from "next";

import AboutContainer from "@/components/conhecer-ruan-vitor/Container";

export const metadata: Metadata = {
  title: "Conhecer Ruan Vitor",
  description: "Conheça a trajetória, as formações e as competências técnicas de Ruan Vitor.",
};

export default function ConhecerRuanVitorPage() {
  return (
    <Box component="main">
      <AboutContainer />
    </Box>
  );
}
