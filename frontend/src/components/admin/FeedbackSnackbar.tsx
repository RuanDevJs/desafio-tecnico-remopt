"use client";

import Alert from "@mui/material/Alert";
import Snackbar from "@mui/material/Snackbar";

export type AdminFeedback = {
  severity: "success" | "error";
  message: string;
};

type FeedbackSnackbarProps = {
  feedback: AdminFeedback | null;
  onClose: () => void;
};

export default function FeedbackSnackbar({ feedback, onClose }: FeedbackSnackbarProps) {
  return (
    <Snackbar
      open={feedback !== null}
      autoHideDuration={4500}
      onClose={(_event, reason) => {
        if (reason === "clickaway") {
          return;
        }

        onClose();
      }}
      anchorOrigin={{ vertical: "top", horizontal: "center" }}
      sx={{ top: { xs: 16, sm: 84 } }}
    >
      <Alert severity={feedback?.severity ?? "success"} variant="filled" onClose={onClose} sx={{ fontWeight: 700 }}>
        {feedback?.message}
      </Alert>
    </Snackbar>
  );
}
