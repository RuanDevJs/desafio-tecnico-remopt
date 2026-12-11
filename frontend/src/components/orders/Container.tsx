"use client";

import Container from "@mui/material/Container";
import Divider from "@mui/material/Divider";
import { useState } from "react";

import { colors } from "@/colors";
import { mockOrders } from "@/data/orders";
import type { Order } from "@/types/order";

import EmptyOrders from "./Empty";
import OrdersHeading from "./Heading";
import OrderList from "./List";
import { OrderDialog } from "./OrderDialog";

export default function OrdersContainer() {
  const orders = mockOrders;
  const [selectedOrder, setSelectedOrder] = useState<Order | null>(null);

  return (
    <Container maxWidth={false} sx={{ maxWidth: 1320, py: { xs: 4, md: 6 } }}>
      <OrdersHeading total={orders.length} />

      <Divider sx={{ borderBottomWidth: 2, borderColor: colors.ink, mb: 1.25 }} />
      <Divider sx={{ borderBottomWidth: 2, borderColor: colors.ink, mb: 4 }} />

      {orders.length === 0 ? (
        <EmptyOrders />
      ) : (
        <OrderList orders={orders} onSelect={setSelectedOrder} />
      )}

      <OrderDialog order={selectedOrder} onClose={() => setSelectedOrder(null)} />
    </Container>
  );
}
