"use client";

import { ArrowOutward, ReceiptLong } from "@mui/icons-material";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import Link from "next/link";

import { colors } from "@/colors";

export default function EmptyOrders() {
  return (
    <Stack spacing={2} sx={{ alignItems: "flex-start", py: { xs: 2, sm: 3 } }}>
      <Box
        sx={{
          alignItems: "center",
          bgcolor: colors.ink,
          display: "flex",
          height: 40,
          justifyContent: "center",
          width: 40,
          borderRadius: "5px"
        }}
      >
        <ReceiptLong sx={{ color: "#fff", fontSize: 22 }} />
      </Box>

      <Typography
        component="h2"
        sx={{
          fontSize: { xs: 22, sm: 26 },
          fontWeight: 800,
          letterSpacing: "-0.03em",
          lineHeight: 1.1,
          textTransform: "uppercase",
        }}
      >
        Nenhum pedido por aqui
      </Typography>

      <Typography sx={{ color: "text.secondary", fontSize: 14, maxWidth: 420 }}>
        As compras ainda não estão disponíveis.
      </Typography>

      <Button
        component={Link}
        href="/"
        variant="outlined"
        endIcon={<ArrowOutward />}
        sx={{
          borderColor: colors.ink,
          borderWidth: 2,
          boxShadow: "4px 4px 0px rgba(0,0,0,100%)",
          color: colors.ink,
          fontSize: 12,
          fontWeight: 800,
          letterSpacing: "0.08em",
          mt: 1,
          px: 2,
          py: 1,
          transition: "0.12s ease-in-out",
          ":hover": {
            background: colors.mint,
            boxShadow: "6px 6px 0px rgba(0,0,0,100%)",
            transform: "translate3d(-1px,-1px,0)",
          },
        }}
      >
        CONHECER PRODUTOS
      </Button>
    </Stack>
  );
}
