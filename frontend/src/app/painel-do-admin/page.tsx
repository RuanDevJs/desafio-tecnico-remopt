import Box from "@mui/material/Box";
import type { Metadata } from "next";

import AdminContainer from "@/components/admin/Container";

export const metadata: Metadata = {
  title: "Painel do Administrador",
  description: "Acompanhe vendas, estoque e pedidos do mercado online.",
};

export default function PainelDoAdmin() {
  return (
    <Box component="main">
      <AdminContainer />
    </Box>
  );
}
