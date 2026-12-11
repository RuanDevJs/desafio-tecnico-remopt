"use client";

import Button from "@mui/material/Button";
import CircularProgress from "@mui/material/CircularProgress";
import Stack from "@mui/material/Stack";

import { colors } from "@/colors";

type FormActionsProps = {
  pending: boolean;
  submitLabel: string;
  pendingLabel: string;
  onCancel: () => void;
};

export default function FormActions({ pending, submitLabel, pendingLabel, onCancel }: FormActionsProps) {
  return (
    <Stack direction={{ xs: "column-reverse", sm: "row" }} spacing={1.5}>
      <Button
        type="button"
        fullWidth
        variant="outlined"
        disabled={pending}
        onClick={onCancel}
        sx={{
          borderColor: colors.ink,
          borderWidth: 2,
          color: colors.ink,
          fontSize: 12,
          fontWeight: 800,
          letterSpacing: "0.08em",
          py: 1.25,
          "&:hover": {
            backgroundColor: colors.mint,
            borderColor: colors.ink,
            borderWidth: 2,
          },
        }}
      >
        Cancelar
      </Button>
      <Button
        type="submit"
        fullWidth
        disabled={pending}
        startIcon={pending ? <CircularProgress color="inherit" size={16} /> : undefined}
        sx={{
          bgcolor: colors.ink,
          color: "#fff",
          fontSize: 12,
          fontWeight: 800,
          letterSpacing: "0.08em",
          py: 1.25,
          "&:hover": {
            bgcolor: "#2a2a2a",
          },
          "&.Mui-disabled": {
            bgcolor: colors.ink,
            color: "#fff",
            opacity: 0.7,
          },
        }}
      >
        {pending ? pendingLabel : submitLabel}
      </Button>
    </Stack>
  );
}
