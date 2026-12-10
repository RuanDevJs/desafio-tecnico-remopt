import Box from "@mui/material/Box";

import HomeContainer from "@/components/home/home-container";
import { SiteHeader } from "@/components/site-header";

export default function HomePage() {
  return (
    <Box component="main">
      <SiteHeader />
      <HomeContainer />
    </Box>
  );
}
