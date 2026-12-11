"use client";

import { Box, Container, Divider, Grid, Skeleton, Stack, Typography } from '@mui/material'
import { useSearchParams } from 'next/navigation'

import { colors } from '@/colors'
import { ProductDialog } from '@/components/dialog/ProductDialog';
import useProducts from '@/hooks/useProducts';

import HeadingProductSection from './Heading';
import ListAllProductSection from './Products'
import ProductSearch from './ProductSearch';

const skeletonCards = Array.from({ length: 9 }, (_, index) => index);

export default function HomeContainer() {
  const name = useSearchParams().get("name");
  const { isLoading, data, isError } = useProducts();
  const products = data?.data ?? [];

  if (isLoading && !name) {
    return (
      <Container maxWidth={false} sx={{ maxWidth: 1320, py: { xs: 4, md: 6 } }}>
        <Grid container sx={{ justifyContent: "space-between", mb: "3rem" }} spacing={2}>
          <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
            <Skeleton variant="rectangular" width="60%" height={50} />
          </Grid>
          <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
            <Skeleton variant="rectangular" width="100%" height={50} />
          </Grid>
        </Grid>
        <Grid container spacing={3}>
          {skeletonCards.map((card) => (
            <Grid key={card} size={{ xs: 12, sm: 6, lg: 4 }}>
              <Skeleton variant="rectangular" width="100%" height={250} />
            </Grid>
          ))}
        </Grid>
      </Container>

    );
  }

  if (isError && !name) {
    return <Typography>Não foi possível carregar os produtos.</Typography>;
  }

  if (!name && data !== undefined && data.data.length === 0) {
    return <Typography>Nenhum produto encontrado.</Typography>;
  }

  if (!name && !data) {
    return null;
  }

  return (
    <Container maxWidth={false} sx={{ maxWidth: 1320, py: { xs: 4, md: 6 } }}>
      <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 2 }}>
        <Box sx={{ bgcolor: colors.stock, height: 12, width: 12 }} />
        <Typography sx={{ color: colors.stock, fontSize: 12, fontWeight: 800, letterSpacing: "0.16em" }}>
          CATÁLOGO / REMOPT
        </Typography>
      </Stack>

      <HeadingProductSection total={products.length} />

      <ProductSearch />

      {isLoading ? (
        <Grid container spacing={3}>
          {skeletonCards.map((card) => (
            <Grid key={card} size={{ xs: 12, sm: 6, lg: 4 }}>
              <Skeleton variant="rectangular" width="100%" height={250} />
            </Grid>
          ))}
        </Grid>
      ) : (
        <>
          <Divider sx={{ borderBottomWidth: 2, borderColor: colors.ink, mb: 3 }} />
          {isError ? (
            <Typography>Não foi possível carregar os produtos.</Typography>
          ) : products.length === 0 ? (
            <Typography>Nenhum produto encontrado.</Typography>
          ) : (
            <ListAllProductSection data={products} />
          )}
        </>
      )}
      <ProductDialog />
    </Container>
  );
}
