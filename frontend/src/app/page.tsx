import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import { colors } from "@/colors";
import { ProductCard } from "@/components/product-card";
import { SiteHeader } from "@/components/site-header";
import { products } from "@/data/products";

export default function HomePage() {
  return (
    <Box component="main">
      <SiteHeader />

      <Container maxWidth="lg" sx={{ py: { xs: 4, md: 6 } }}>
        <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 2 }}>
          <Box sx={{ bgcolor: colors.stock, height: 12, width: 12 }} />
          <Typography sx={{ color: colors.stock, fontSize: 12, fontWeight: 800, letterSpacing: "0.16em" }}>
            CATÁLOGO / REMOPT
          </Typography>
        </Stack>

        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={2}
          sx={{ alignItems: { sm: "center" }, justifyContent: "space-between", mb: 2 }}
        >
          <Typography
            component="h1"
            sx={{
              fontSize: { xs: 36, md: 56 },
              fontWeight: 800,
              letterSpacing: "-0.04em",
              lineHeight: 0.95,
            }}
          >
            TODOS OS PRODUTOS
          </Typography>

          <Box sx={{ bgcolor: colors.mint, px: 1.5, py: 0.75, width: "fit-content" }}>
            <Typography sx={{ fontSize: 14, fontWeight: 700, letterSpacing: "0.08em" }}>
              {products.length} PRODUTOS
            </Typography>
          </Box>
        </Stack>

        <Divider sx={{ borderBottomWidth: 2, borderColor: colors.ink, mb: 3 }} />

        <Grid container spacing={3}>
          {products.map((product, index) => (
            <Grid key={product.name} size={{ xs: 12, sm: 6, lg: 4 }}>
              <ProductCard product={product} index={index} total={products.length} />
            </Grid>
          ))}
        </Grid>
      </Container>
    </Box>
  );
}
