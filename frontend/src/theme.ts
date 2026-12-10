"use client";

import { createTheme } from "@mui/material/styles";

import { colors } from "@/colors";

export const theme = createTheme({
  palette: {
    background: {
      default: colors.page,
      paper: "#ffffff",
    },
    divider: colors.ink,
    primary: {
      main: colors.ink,
    },
    text: {
      primary: colors.ink,
      secondary: colors.muted,
    },
  },
  shape: {
    borderRadius: 0,
  },
  typography: {
    button: {
      fontWeight: 700,
      textTransform: "none",
    },
    fontFamily: "var(--font-default), sans-serif",
  },
});
