import Box from "@mui/material/Box";
import { Suspense } from "react";

import HomeContainer from "@/components/home/Container";

export default function HomePage() {
  return (
    <Box component="main">
      <Suspense fallback={null}>
        <HomeContainer />
      </Suspense>
    </Box>
  );
}
