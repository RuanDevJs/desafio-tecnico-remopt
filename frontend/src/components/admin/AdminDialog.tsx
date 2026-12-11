"use client";

import { Close } from "@mui/icons-material";
import Dialog from "@mui/material/Dialog";
import IconButton from "@mui/material/IconButton";
import Slide from "@mui/material/Slide";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import { forwardRef, type ReactElement, type ReactNode, type Ref } from "react";

import { colors } from "@/colors";

const SlideUp = forwardRef(function SlideUp(props: { children: ReactElement }, ref: Ref<unknown>) {
  return <Slide direction="up" ref={ref} {...props} />;
});

type AdminDialogProps = {
  open: boolean;
  title: string;
  titleId: string;
  closeDisabled: boolean;
  onClose: () => void;
  corner?: ReactNode;
  zIndex?: number;
  concealed?: boolean;
  children: ReactNode;
};

export default function AdminDialog({
  open,
  title,
  titleId,
  closeDisabled,
  onClose,
  corner,
  zIndex,
  concealed = false,
  children,
}: AdminDialogProps) {
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)", { noSsr: true });

  return (
    <Dialog
      open={open}
      onClose={onClose}
      aria-labelledby={titleId}
      sx={zIndex === undefined ? undefined : { zIndex }}
      slots={{ transition: SlideUp }}
      transitionDuration={reduceMotion ? 0 : 320}
      maxWidth={false}
      slotProps={{
        paper: {
          elevation: 0,
          sx: {
            border: `1px solid ${colors.ink}`,
            boxShadow: "none",
            m: { xs: 1.5, sm: 2 },
            maxWidth: 560,
            visibility: concealed ? "hidden" : "visible",
            width: { xs: "calc(100% - 24px)", sm: "calc(100% - 32px)" },
          },
        },
        backdrop: {
          sx: concealed ? { backgroundColor: "transparent" } : undefined,
        },
      }}
    >
      <Stack
        direction="row"
        sx={{
          alignItems: "flex-start",
          borderBottom: `1px solid ${colors.ink}`,
          gap: 2,
          justifyContent: "space-between",
          px: 2.5,
          py: 2.5,
        }}
      >
        <Typography
          component="h2"
          id={titleId}
          sx={{
            fontSize: { xs: 26, sm: 32 },
            fontWeight: 800,
            letterSpacing: "-0.04em",
            lineHeight: 1,
            textTransform: "uppercase",
          }}
        >
          {title}
        </Typography>
        <Stack spacing={0.75} sx={{ alignItems: "flex-end", flexShrink: 0 }}>
          <IconButton
            aria-label="Fechar"
            disabled={closeDisabled}
            onClick={onClose}
            sx={{
              border: `1px solid ${colors.ink}`,
              borderRadius: 0,
              color: colors.ink,
              flexShrink: 0,
              height: 36,
              width: 36,
            }}
          >
            <Close sx={{ fontSize: 18 }} />
          </IconButton>
          {corner}
        </Stack>
      </Stack>
      {children}
    </Dialog>
  );
}
