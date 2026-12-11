"use client";

import Grid from "@mui/material/Grid";

import type { Order } from "@/types/order";

import { OrderCard } from "./OrderCard";

type OrderListProps = {
  orders: Order[];
  onSelect: (order: Order) => void;
};

export default function OrderList({ orders, onSelect }: OrderListProps) {
  return (
    <Grid container spacing={3}>
      {orders.map((order, index) => (
        <Grid key={order.id} size={{ xs: 12, sm: 6, lg: 4 }}>
          <OrderCard order={order} index={index} total={orders.length} onSelect={onSelect} />
        </Grid>
      ))}
    </Grid>
  );
}
