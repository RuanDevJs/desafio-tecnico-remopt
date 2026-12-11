"use client";

import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import type { SyntheticEvent } from "react";

import { adminTabsSx } from "../styles";

export type ProductSection = "cadastrar" | "alterar" | "analytics";

const tabs: { value: ProductSection; label: string }[] = [
  { label: "Cadastrar um novo produto", value: "cadastrar" },
  { label: "Alterar Produto", value: "alterar" },
  { label: "Analytics", value: "analytics" },
];

type ProductTabsProps = {
  value: ProductSection;
  onChange: (value: ProductSection) => void;
};

export default function ProductTabs({ value, onChange }: ProductTabsProps) {
  function handleChange(_event: SyntheticEvent, next: ProductSection) {
    onChange(next);
  }

  return (
    <Tabs
      value={value}
      onChange={handleChange}
      aria-label="Configuração de produto"
      variant="scrollable"
      scrollButtons="auto"
      allowScrollButtonsMobile
      sx={{ ...adminTabsSx, mb: 3 }}
    >
      {tabs.map((tab) => (
        <Tab
          key={tab.value}
          value={tab.value}
          label={tab.label}
          id={`product-tab-${tab.value}`}
          aria-controls={`product-panel-${tab.value}`}
        />
      ))}
    </Tabs>
  );
}
