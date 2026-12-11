"use client";

import { ShoppingCart } from "@mui/icons-material";
import Button from "@mui/material/Button";
import { useState } from "react";

import { colors } from "@/colors";

import { ShoppingCartDialog } from "./ShoppingCartDialog";

export function CartButton() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <Button
        type="button"
        variant="outlined"
        endIcon={<ShoppingCart />}
        onClick={() => setOpen(true)}
        sx={{
          borderColor: colors.ink,
          borderWidth: 2,
          boxShadow: "4px 4px 0px rgba(0,0,0,100%)",
          color: colors.ink,
          fontSize: 12,
          fontWeight: 800,
          justifySelf: { xs: "start", lg: "end" },
          flexShrink: 0,
          letterSpacing: "0.08em",
          px: 2,
          py: 1,
          whiteSpace: "nowrap",
          width: "fit-content",
          transition: "0.12s ease-in-out",
          ":hover": {
            background: colors.mint,
            boxShadow: "6px 6px 0px rgba(0,0,0,100%)",
            transform: "translate3d(-1px,-1px,0)",
          },
        }}
      >
        Meu Carrinho
      </Button>
      <ShoppingCartDialog open={open} onClose={() => setOpen(false)} />
    </>
  );
}
