"use client";

import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Fade from "@mui/material/Fade";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useState } from "react";

import AboutTabs, { type AboutTab } from "./AboutTabs";
import AboutHeader from "./Header";
import MyEducation from "./sections/MyEducation";
import MyStacks from "./sections/MyStacks";
import MyStory from "./sections/MyStory";

const panels = {
  formacoes: MyEducation,
  historia: MyStory,
  stacks: MyStacks,
};

export default function AboutContainer() {
  const [tab, setTab] = useState<AboutTab>("historia");
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)", { noSsr: true });
  const Panel = panels[tab];

  return (
    <Container maxWidth={false} sx={{ maxWidth: 1320, pb: { xs: 6, md: 10 }, pt: { xs: 4, md: 7 } }}>
      <AboutHeader />
      <AboutTabs value={tab} onChange={setTab} />

      <Fade in appear key={tab} timeout={reduceMotion ? 0 : 320}>
        <Box
          role="tabpanel"
          id={`about-panel-${tab}`}
          aria-labelledby={`about-tab-${tab}`}
          sx={{ mt: { xs: 3.5, md: 5 } }}
        >
          <Panel />
        </Box>
      </Fade>
    </Container>
  );
}
