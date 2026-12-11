import Box from "@mui/material/Box";
import type { Metadata } from "next";

import OrdersContainer from "@/components/orders/Container";

export const metadata: Metadata = {
  title: "Meus pedidos",
  description: "Acompanhe as compras realizadas no mercado online.",
};

export default function OrdersPage() {
  return (
    <Box component="main">
      <OrdersContainer />
    </Box>
  );
}
