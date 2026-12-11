"use client";

import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import type { SyntheticEvent } from "react";

import { adminTabsSx } from "./styles";

export type AdminTab = "grafico" | "produtos" | "pedidos";

const tabs: { value: AdminTab; label: string }[] = [
  { label: "Gráfico", value: "grafico" },
  { label: "Configuração de Produto", value: "produtos" },
  { label: "Configuração de Pedidos", value: "pedidos" },
];

type AdminTabsProps = {
  value: AdminTab;
  onChange: (value: AdminTab) => void;
};

export default function AdminTabs({ value, onChange }: AdminTabsProps) {
  function handleChange(_event: SyntheticEvent, next: AdminTab) {
    onChange(next);
  }

  return (
    <Tabs
      value={value}
      onChange={handleChange}
      aria-label="Seções do painel"
      variant="scrollable"
      scrollButtons="auto"
      allowScrollButtonsMobile
      sx={adminTabsSx}
    >
      {tabs.map((tab) => (
        <Tab
          key={tab.value}
          value={tab.value}
          label={tab.label}
          id={`admin-tab-${tab.value}`}
          aria-controls={`admin-panel-${tab.value}`}
        />
      ))}
    </Tabs>
  );
}
