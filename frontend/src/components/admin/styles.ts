import { colors } from "@/colors";

export const adminTabsSx = {
  borderBottom: `2px solid ${colors.ink}`,
  minHeight: 52,
  "& .MuiTabs-indicator": {
    backgroundColor: colors.ink,
    height: 3,
  },
  "& .MuiTabs-scrollButtons.Mui-disabled": {
    opacity: 0.3,
  },
  "& .MuiTab-root": {
    color: colors.muted,
    fontSize: 13,
    fontWeight: 800,
    letterSpacing: "0.06em",
    minHeight: 52,
    px: { xs: 1.5, sm: 2.5 },
    textTransform: "uppercase",
    transition: "background-color 0.15s ease, color 0.15s ease",
    "&:hover": {
      backgroundColor: "rgba(168, 231, 204, 0.28)",
      color: colors.ink,
    },
    "&.Mui-selected": {
      backgroundColor: colors.mint,
      color: colors.ink,
    },
  },
};

export function liftCardSx(shadowColor: string = colors.ink) {
  return {
    borderColor: shadowColor,
    borderStyle: "solid" as const,
    borderWidth: "1px",
    height: "100%",
    transition: "0.15s ease-in-out",
    "&:hover": {
      border: `1.5px solid ${shadowColor}`,
      boxShadow: `8px 8px 0 ${shadowColor}`,
      transform: "translate3d(-3px,-3px,0)",
    },
  };
}
