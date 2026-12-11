"use client";

import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import Grid from "@mui/material/Grid";
import Skeleton from "@mui/material/Skeleton";
import Typography from "@mui/material/Typography";

import { colors } from "@/colors";
import useOrders from "@/hooks/useOrder";

import EmptyOrders from "./Empty";
import OrdersHeading from "./Heading";
import OrderList from "./List";
import { OrderDialog } from "./OrderDialog";

const skeletonCards = Array.from({ length: 3 }, (_, index) => index);

export default function OrdersContainer() {
  const { findAllOrdersQuery } = useOrders();
  const { data, isLoading, isError } = findAllOrdersQuery;

  const orders = data?.data ?? [];

  if (isLoading) {
    return (
      <Container maxWidth={false} sx={{ maxWidth: 1320, py: { xs: 4, md: 6 } }}>
        <Grid container spacing={3}>
          {skeletonCards.map((card) => (
            <Grid key={card} size={{ xs: 12, sm: 6, lg: 4 }}>
              <Skeleton variant="rectangular" width="100%" height={230} />
            </Grid>
          ))}
        </Grid>
      </Container>
    );
  }

  if (isError) {
    return <Typography>Não foi possível carregar os pedidos.</Typography>;
  }

  return (
    <Container maxWidth={false} sx={{ maxWidth: 1320, py: { xs: 4, md: 6 } }}>
      <OrdersHeading total={orders.length} />

      <Divider sx={{ borderBottomWidth: 2, borderColor: colors.ink, mb: 1.25 }} />
      <Divider sx={{ borderBottomWidth: 2, borderColor: colors.ink, mb: 4 }} />

      {orders.length === 0 ? (
        <EmptyOrders />
      ) : (
        <OrderList orders={orders} />
      )}

      <OrderDialog />
    </Container>
  );
}
