"use client"
import { ArrowOutward } from "@mui/icons-material";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import { colors } from "@/colors";
import { useDialogStore } from "@/stores/dialog-store";
import type { Product } from "@/types/product";

type ProductCardProps = {
  product: Product;
  index: number;
  total: number;
};

export function ProductCard({ product, index, total }: ProductCardProps) {
  const inStock = product.stock > 0;
  const statusColor = inStock ? colors.stock : colors.muted;
  const { persist } = useDialogStore();
  return (
    <Card
      variant="outlined"
      sx={{
        borderWidth: "1px",
        borderStyle: "solid",
        borderColor: colors.ink,
        height: "100%",
        transition: "0.15s ease-in-out",
        "&:hover": {
          boxShadow: `8px 8px 0 ${colors.ink}`,
          transform: "translate3d(-3px,-3px,0)",
          border: `1.5px solid`
        },
      }}
    >
      <CardContent
        sx={{
          display: "flex",
          flexDirection: "column",
          height: "100%",
          minHeight: 230,
          p: 2.5,
          "&:last-child": { pb: 2.5 },
        }}
      >
        <Stack direction="row" sx={{ alignItems: "center", justifyContent: "space-between" }}>
          <Typography sx={{ color: "text.secondary", fontSize: 12, fontWeight: 600, letterSpacing: "0.08em" }}>
            {pad(index + 1)} / {pad(total)}
          </Typography>

          <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
            <Box sx={{ bgcolor: statusColor, height: 8, width: 8 }} />
            <Typography sx={{ color: statusColor, fontSize: 11, fontWeight: 800, letterSpacing: "0.12em" }}>
              {inStock ? "EM ESTOQUE" : "SEM ESTOQUE"}
            </Typography>
          </Stack>
        </Stack>

        <Box sx={{ mt: 3 }}>
          <Typography
            component="h2"
            sx={{
              fontSize: 20,
              fontWeight: 800,
              letterSpacing: "0.01em",
              lineHeight: 1.2,
              textTransform: "uppercase",
            }}
          >
            {product.name}
          </Typography>
          <Typography
            sx={{ color: "text.secondary", fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", mt: 1 }}
          >
            {unitsLabel(product.stock)}
          </Typography>
        </Box>

        <Stack
          direction="row"
          sx={{ alignItems: "center", flexWrap: "wrap", gap: 1, justifyContent: "space-between", mt: "auto", pt: 3 }}
        >
          <Typography sx={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em" }}>
            {formatPrice(product.price)}
          </Typography>
          <Button
            variant="outlined"
            endIcon={<ArrowOutward sx={{ fontSize: 16 }} />}
            sx={{
              borderColor: colors.ink,
              color: colors.ink,
              fontSize: 11,
              fontWeight: 800,
              letterSpacing: "0.08em",
              px: 1.5,
              py: 0.75,
            }}
            onClick={() => persist({ selectedProduct: product, showDialog: true })}
          >
            VER DETALHES
          </Button>
        </Stack>
      </CardContent>
    </Card>
  );
}

function pad(value: number) {
  return String(value).padStart(2, "0");
}

function unitsLabel(stock: number) {
  if (stock === 1) {
    return "1 UNIDADE DISPONÍVEL";
  }

  return `${stock} UNIDADES DISPONÍVEIS`;
}

function formatPrice(price: string) {
  return Number(price).toLocaleString("pt-BR", {
    currency: "BRL",
    style: "currency",
  });
}
