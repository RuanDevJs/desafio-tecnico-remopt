"use client";

import { Add, Remove } from "@mui/icons-material";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Collapse from "@mui/material/Collapse";
import IconButton from "@mui/material/IconButton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import useMediaQuery from "@mui/material/useMediaQuery";
import { useState } from "react";

import { colors } from "@/colors";

import { type CartLine,formatCents } from "./cart-math";

type CartItemCardProps = {
  line: CartLine;
  onQuantityChange: (id: string, quantity: number) => void;
  onRemove: (id: string) => void;
};

export function CartItemCard({ line, onQuantityChange, onRemove }: CartItemCardProps) {
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const [exiting, setExiting] = useState(false);
  const atMinimum = line.quantity <= 1;
  const atStockLimit = line.stock !== null && line.quantity >= line.stock;

  function changeQuantity(nextQuantity: number) {
    if (exiting || nextQuantity < 1) {
      return;
    }

    if (line.stock !== null && nextQuantity > line.stock) {
      return;
    }

    onQuantityChange(line.id, nextQuantity);
  }

  function remove() {
    if (exiting) {
      return;
    }

    setExiting(true);
  }

  return (
    <Collapse in={!exiting} timeout={reduceMotion ? 0 : 220} onExited={() => onRemove(line.id)} unmountOnExit>
      <Stack
        spacing={1.5}
        sx={{
          border: `1px solid ${colors.ink}`,
          p: 2,
        }}
      >
        <Stack direction="row" spacing={2} sx={{ alignItems: "flex-start", justifyContent: "space-between" }}>
          <Typography
            component="h3"
            sx={{
              fontSize: { xs: 16, sm: 18 },
              fontWeight: 800,
              letterSpacing: "-0.02em",
              lineHeight: 1.2,
              textTransform: "uppercase",
            }}
          >
            {line.name}
          </Typography>
          <Button
            type="button"
            onClick={remove}
            sx={{
              color: colors.muted,
              flexShrink: 0,
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.08em",
              minWidth: 0,
              px: 0.5,
              py: 0,
            }}
          >
            Remover
          </Button>
        </Stack>

        <Typography sx={{ color: "text.secondary", fontSize: 12, fontWeight: 700, letterSpacing: "0.06em" }}>
          {line.unitCents === null ? "Preço unitário indisponível" : `Preço unitário ${formatCents(line.unitCents)}`}
        </Typography>

        <Stack
          direction="row"
          spacing={2}
          sx={{ alignItems: "center", justifyContent: "space-between" }}
        >
          <Stack
            direction="row"
            sx={{
              alignItems: "center",
              border: `1px solid ${colors.ink}`,
              width: "fit-content",
            }}
          >
            <IconButton
              aria-label={`Diminuir quantidade de ${line.name}`}
              disabled={atMinimum}
              onClick={() => changeQuantity(line.quantity - 1)}
              sx={{ borderRadius: 0, color: colors.ink, height: 36, width: 36 }}
            >
              <Remove fontSize="small" />
            </IconButton>
            <Typography sx={{ fontSize: 16, fontWeight: 800, minWidth: 28, textAlign: "center" }}>
              {line.quantity}
            </Typography>
            <IconButton
              aria-label={`Aumentar quantidade de ${line.name}`}
              disabled={atStockLimit}
              onClick={() => changeQuantity(line.quantity + 1)}
              sx={{ borderRadius: 0, color: colors.ink, height: 36, width: 36 }}
            >
              <Add fontSize="small" />
            </IconButton>
          </Stack>

          <Box sx={{ textAlign: "right" }}>
            <Typography sx={{ color: "text.secondary", fontSize: 10, fontWeight: 800, letterSpacing: "0.12em" }}>
              SUBTOTAL
            </Typography>
            <Typography sx={{ fontSize: 20, fontWeight: 800, letterSpacing: "-0.03em" }}>
              {line.subtotalCents === null ? "—" : formatCents(line.subtotalCents)}
            </Typography>
          </Box>
        </Stack>
      </Stack>
    </Collapse>
  );
}
