"use client";

import Tab from "@mui/material/Tab";
import Tabs from "@mui/material/Tabs";
import type { SyntheticEvent } from "react";

import { colors } from "@/colors";
import { adminTabsSx } from "@/components/admin/styles";

export type AboutTab = "historia" | "formacoes" | "stacks";

const tabs: { value: AboutTab; label: string }[] = [
  { label: "Minha História", value: "historia" },
  { label: "Minhas Formações", value: "formacoes" },
  { label: "Minhas Stacks", value: "stacks" },
];

type AboutTabsProps = {
  value: AboutTab;
  onChange: (value: AboutTab) => void;
};

export default function AboutTabs({ value, onChange }: AboutTabsProps) {
  function handleChange(_event: SyntheticEvent, next: AboutTab) {
    onChange(next);
  }

  return (
    <Tabs
      value={value}
      onChange={handleChange}
      aria-label="Seções da apresentação"
      variant="scrollable"
      scrollButtons="auto"
      allowScrollButtonsMobile
      sx={{
        ...adminTabsSx,
        mt: { xs: 5, md: 6 },
        "& .MuiTab-root": {
          ...adminTabsSx["& .MuiTab-root"],
          flex: { md: 1 },
          fontSize: { xs: 13, sm: 15 },
          maxWidth: { md: "none" },
          minHeight: 56,
        },
        "& .MuiTabs-indicator": {
          backgroundColor: colors.ink,
          height: 3,
        },
      }}
    >
      {tabs.map((tab) => (
        <Tab
          key={tab.value}
          value={tab.value}
          label={tab.label}
          id={`about-tab-${tab.value}`}
          aria-controls={`about-panel-${tab.value}`}
        />
      ))}
    </Tabs>
  );
}
