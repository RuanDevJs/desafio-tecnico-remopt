import Box from "@mui/material/Box";

import { SiteHeader } from "@/components/Header";
import HomeContainer from "@/components/home/Container";

export default function HomePage() {
  return (
    <Box component="main">
      <SiteHeader />
      <HomeContainer />

    </Box>
  );
}
