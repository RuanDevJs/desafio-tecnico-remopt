"use client";

import Box from "@mui/material/Box";
import { useState } from "react";

import SectionHeading from "@/components/admin/SectionHeading";

import Analytics from "./Analytics";
import CreateProduct from "./CreateProduct";
import EditProduct from "./EditProduct";
import ProductTabs, { type ProductSection } from "./ProductTabs";

export default function ProductConfig() {
  const [section, setSection] = useState<ProductSection>("cadastrar");

  return (
    <Box component="section" role="tabpanel" id="admin-panel-produtos" aria-labelledby="admin-tab-produtos">
      <SectionHeading
        id="admin-produtos-title"
        title="Configuração de Produto"
        description="Cadastre itens, atualize o catálogo e acompanhe o estoque."
        badge={null}
      />
      <ProductTabs value={section} onChange={setSection} />
      {section === "cadastrar" ? <CreateProduct /> : null}
      {section === "alterar" ? <EditProduct /> : null}
      {section === "analytics" ? <Analytics /> : null}
    </Box>
  );
}
