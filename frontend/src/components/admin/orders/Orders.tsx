"use client";

import { ReceiptLong } from "@mui/icons-material";
import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useEffect } from "react";

import { colors } from "@/colors";
import SectionHeading from "@/components/admin/SectionHeading";
import OrderList from "@/components/orders/List";
import { OrderDialog } from "@/components/orders/OrderDialog";
import useOrder from "@/hooks/useOrder";
import { useOrderDialogStore } from "@/stores/order-dialog-store";

const skeletonCards = Array.from({ length: 3 }, (_, index) => index);

export default function AdminOrders() {
  const { findAllOrdersQuery } = useOrder();
  const persist = useOrderDialogStore((state) => state.persist);
  const { data, isLoading, isError } = findAllOrdersQuery;
  const orders = data?.data ?? [];
  const badge = orders.length > 0 ? `${orders.length} ${orders.length === 1 ? "PEDIDO" : "PEDIDOS"}` : null;

  useEffect(() => {
    return () => {
      persist({ selectedOrder: null, showDialog: false });
    };
  }, [persist]);

  return (
    <Box component="section" role="tabpanel" id="admin-panel-pedidos" aria-labelledby="admin-tab-pedidos">
      <SectionHeading
        id="admin-pedidos-title"
        title="Configuração de Pedidos"
        description="Pedidos realizados no catálogo, com itens e valores."
        badge={isLoading || isError ? null : badge}
      />

      {isLoading ? (
        <Grid container spacing={3}>
          {skeletonCards.map((card) => (
            <Grid key={card} size={{ xs: 12, sm: 6, lg: 4 }}>
              <Skeleton variant="rectangular" width="100%" height={230} />
            </Grid>
          ))}
        </Grid>
      ) : isError ? (
        <Typography>Não foi possível carregar os pedidos.</Typography>
      ) : orders.length === 0 ? (
        <EmptyAdminOrders />
      ) : (
        <OrderList orders={orders} />
      )}

      <OrderDialog />
    </Box>
  );
}

function EmptyAdminOrders() {
  return (
    <Stack spacing={2} sx={{ alignItems: "flex-start", py: { xs: 1, sm: 2 } }}>
      <Box
        sx={{
          alignItems: "center",
          bgcolor: colors.ink,
          borderRadius: "5px",
          display: "flex",
          height: 40,
          justifyContent: "center",
          width: 40,
        }}
      >
        <ReceiptLong sx={{ color: "#fff", fontSize: 22 }} />
      </Box>
      <Typography
        component="h2"
        sx={{
          fontSize: { xs: 22, sm: 26 },
          fontWeight: 800,
          letterSpacing: "-0.03em",
          lineHeight: 1.1,
          textTransform: "uppercase",
        }}
      >
        Nenhum pedido realizado
      </Typography>
      <Typography sx={{ color: "text.secondary", fontSize: 14, maxWidth: 460 }}>
        Quando alguém concluir uma compra no catálogo, o pedido aparece aqui.
      </Typography>
    </Stack>
  );
}
