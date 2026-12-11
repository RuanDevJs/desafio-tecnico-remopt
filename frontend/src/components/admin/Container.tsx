"use client";

import Box from "@mui/material/Box";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import { useState } from "react";

import { colors } from "@/colors";

import AdminTabs, { type AdminTab } from "./AdminTabs";
import Dashboard from "./dashboard/Dashboard";
import AdminOrders from "./orders/Orders";
import ProductConfig from "./products/ProductConfig";

export default function AdminContainer() {
  const [tab, setTab] = useState<AdminTab>("grafico");

  return (
    <Container maxWidth={false} sx={{ maxWidth: 1320, py: { xs: 4, md: 6 } }}>
      <Stack direction="row" spacing={1} sx={{ alignItems: "center", mb: 3 }}>
        <Box sx={{ bgcolor: colors.stock, height: 12, width: 12 }} />
        <Typography sx={{ color: colors.stock, fontSize: 12, fontWeight: 800, letterSpacing: "0.16em" }}>
          ADMINISTRAÇÃO / REMOPT
        </Typography>
      </Stack>

      <AdminTabs value={tab} onChange={setTab} />

      <Box sx={{ mt: 3 }}>
        {tab === "grafico" ? <Dashboard /> : null}
        {tab === "produtos" ? <ProductConfig /> : null}
        {tab === "pedidos" ? <AdminOrders /> : null}
      </Box>
    </Container>
  );
}
