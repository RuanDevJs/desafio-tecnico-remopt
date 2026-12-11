"use client";

import { ArrowOutward } from "@mui/icons-material";
import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardActionArea from "@mui/material/CardActionArea";
import CardContent from "@mui/material/CardContent";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";

import { colors } from "@/colors";
import { formatBRL, padIndex } from "@/components/orders/format";
import type { Product } from "@/types/product";

import { liftCardSx } from "../styles";

type EditProductCardProps = {
  product: Product;
  index: number;
  total: number;
  onSelect: (product: Product) => void;
};

export default function EditProductCard({ product, index, total, onSelect }: EditProductCardProps) {
  const inStock = product.stock > 0;
  const statusColor = inStock ? colors.stock : colors.muted;

  return (
    <Card variant="outlined" sx={liftCardSx()}>
      <CardActionArea
        onClick={() => onSelect(product)}
        aria-label={`Alterar ${product.name}`}
        sx={{ height: "100%", "& .MuiCardActionArea-focusHighlight": { background: "transparent" } }}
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
              {padIndex(index + 1)} / {padIndex(total)}
            </Typography>
            <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
              <Box sx={{ bgcolor: statusColor, height: 8, width: 8 }} />
              <Typography sx={{ color: statusColor, fontSize: 11, fontWeight: 800, letterSpacing: "0.12em" }}>
                {inStock ? "EM ESTOQUE" : "ESGOTADO"}
              </Typography>
            </Stack>
          </Stack>

          <Box sx={{ mt: 3 }}>
            <Typography
              component="h3"
              sx={{
                fontSize: 20,
                fontWeight: 800,
                letterSpacing: "0.01em",
                lineHeight: 1.2,
                overflowWrap: "anywhere",
                textTransform: "uppercase",
              }}
            >
              {product.name}
            </Typography>
            <Typography sx={{ color: "text.secondary", fontSize: 11, fontWeight: 600, letterSpacing: "0.12em", mt: 1 }}>
              {unitsLabel(product.stock)}
            </Typography>
          </Box>

          <Stack
            direction="row"
            sx={{ alignItems: "center", flexWrap: "wrap", gap: 1, justifyContent: "space-between", mt: "auto", pt: 3 }}
          >
            <Typography sx={{ fontSize: 28, fontWeight: 800, letterSpacing: "-0.03em" }}>
              {formatBRL(product.price)}
            </Typography>
            <Box
              sx={{
                alignItems: "center",
                border: `1px solid ${colors.ink}`,
                color: colors.ink,
                display: "inline-flex",
                fontSize: 11,
                fontWeight: 800,
                gap: 0.75,
                letterSpacing: "0.08em",
                px: 1.5,
                py: 0.75,
              }}
            >
              ALTERAR
              <ArrowOutward sx={{ fontSize: 16 }} />
            </Box>
          </Stack>
        </CardContent>
      </CardActionArea>
    </Card>
  );
}

function unitsLabel(stock: number) {
  if (stock === 1) {
    return "1 UNIDADE DISPONÍVEL";
  }

  return `${stock} UNIDADES DISPONÍVEIS`;
}
