"use client";

import Box from "@mui/material/Box";
import Card from "@mui/material/Card";
import CardContent from "@mui/material/CardContent";
import Grid from "@mui/material/Grid";
import Skeleton from "@mui/material/Skeleton";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import type { ReactNode } from "react";

import { colors } from "@/colors";
import {
  LOW_STOCK_THRESHOLD,
  lowestSales,
  productsLowOnStock,
  productsOutOfStock,
  salesChampion,
  totalSalesAmount,
} from "@/components/admin/sales";
import { AdminSubheading } from "@/components/admin/SectionHeading";
import { liftCardSx } from "@/components/admin/styles";
import { formatBRL } from "@/components/orders/format";
import useAdminProducts from "@/hooks/useAdminProducts";
import useOrder from "@/hooks/useOrder";
import type { Order } from "@/types/order";
import type { Product } from "@/types/product";

const skeletonCards = Array.from({ length: 5 }, (_, index) => index);
const criticalColor = "#c0392b";
const warningColor = "#d08900";

export default function Analytics() {
  const { productsQuery } = useAdminProducts();
  const { findAllOrdersQuery } = useOrder();
  const products = productsQuery.data?.data ?? [];
  const orders = findAllOrdersQuery.data?.data ?? [];
  const isLoading = productsQuery.isLoading || findAllOrdersQuery.isLoading;
  const isError = productsQuery.isError || findAllOrdersQuery.isError;

  return (
    <Box component="section" role="tabpanel" id="product-panel-analytics" aria-labelledby="product-tab-analytics">
      <AdminSubheading
        title="Analytics"
        description="Vendas acumuladas, extremos do catálogo e alertas de estoque."
        badge={null}
      />

      <Box sx={{ mt: 3 }}>
        {isLoading ? (
          <Grid container spacing={3}>
            {skeletonCards.map((card) => (
              <Grid key={card} size={{ xs: 12, sm: 6, lg: card > 2 ? 6 : 4 }}>
                <Skeleton variant="rectangular" width="100%" height={220} />
              </Grid>
            ))}
          </Grid>
        ) : isError ? (
          <Typography>Não foi possível carregar os indicadores.</Typography>
        ) : (
          <AnalyticsGrid products={products} orders={orders} />
        )}
      </Box>
    </Box>
  );
}

function AnalyticsGrid({ products, orders }: { products: Product[]; orders: Order[] }) {
  const champion = salesChampion(orders);
  const lowest = lowestSales(orders, products);
  const outOfStock = productsOutOfStock(products);
  const lowStock = productsLowOnStock(products);
  const total = totalSalesAmount(orders);

  return (
    <Grid container spacing={3}>
      <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
        <MetricCard
          index="01"
          title="Total de vendas"
          description={orders.length === 1 ? "1 pedido realizado." : `${orders.length} pedidos realizados.`}
        >
          <Typography sx={{ fontSize: { xs: 32, md: 40 }, fontWeight: 800, letterSpacing: "-0.04em", lineHeight: 1, mt: 2 }}>
            {formatBRL(total)}
          </Typography>
        </MetricCard>
      </Grid>
      <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
        <MetricCard index="02" title="Campeão de vendas" description="Produto com a maior quantidade de unidades vendidas.">
          {champion ? (
            <ProductStat name={champion.name} quantity={champion.quantity} />
          ) : (
            <Typography sx={{ mt: 2 }}>Nenhuma venda registrada.</Typography>
          )}
        </MetricCard>
      </Grid>
      <Grid size={{ xs: 12, sm: 6, lg: 4 }}>
        <MetricCard index="03" title="Menor desempenho de vendas" description="Produto com a menor quantidade de unidades vendidas.">
          {lowest ? (
            <ProductStat name={lowest.name} quantity={lowest.quantity} />
          ) : (
            <Typography sx={{ mt: 2 }}>Nenhum produto cadastrado.</Typography>
          )}
        </MetricCard>
      </Grid>
      <Grid size={{ xs: 12, lg: 6 }}>
        <StockCard
          index="04"
          title="Produtos sem estoque"
          description="Produtos com quantidade igual a zero, indisponíveis para venda."
          badge="Alerta crítico"
          active={outOfStock.length > 0}
          color={criticalColor}
          badgeColor="#fff"
          background="#fff5f5"
          products={outOfStock}
          emptyMessage="Nenhum produto sem estoque."
        />
      </Grid>
      <Grid size={{ xs: 12, lg: 6 }}>
        <StockCard
          index="05"
          title="Estoque baixo"
          description={`Produtos com menos de ${LOW_STOCK_THRESHOLD} unidades ainda disponíveis.`}
          badge="Atenção"
          active={lowStock.length > 0}
          color={warningColor}
          badgeColor={colors.ink}
          background="#fff8eb"
          products={lowStock}
          emptyMessage="Nenhum produto com estoque baixo."
        />
      </Grid>
    </Grid>
  );
}

function MetricCard({
  index,
  title,
  description,
  children,
}: {
  index: string;
  title: string;
  description: string;
  children: ReactNode;
}) {
  return (
    <Card variant="outlined" sx={liftCardSx()}>
      <CardContent sx={{ display: "flex", flexDirection: "column", height: "100%", minHeight: 230, p: 2.5, "&:last-child": { pb: 2.5 } }}>
        <Typography sx={{ color: "text.secondary", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em" }}>{index}</Typography>
        <Typography component="h3" sx={{ fontSize: 22, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.15, mt: 2, textTransform: "uppercase" }}>
          {title}
        </Typography>
        <Typography sx={{ color: "text.secondary", fontSize: 14, mt: 1 }}>{description}</Typography>
        <Box sx={{ mt: "auto", pt: 2 }}>{children}</Box>
      </CardContent>
    </Card>
  );
}

function ProductStat({ name, quantity }: { name: string; quantity: number }) {
  return (
    <Box sx={{ mt: 2 }}>
      <Typography sx={{ fontSize: 20, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.2, overflowWrap: "anywhere", textTransform: "uppercase" }}>
        {name}
      </Typography>
      <Typography sx={{ fontSize: 14, fontWeight: 800, letterSpacing: "0.08em", mt: 1 }}>
        {quantity === 1 ? "1 UNIDADE VENDIDA" : `${quantity} UNIDADES VENDIDAS`}
      </Typography>
    </Box>
  );
}

function StockCard({
  index,
  title,
  description,
  badge,
  active,
  color,
  badgeColor,
  background,
  products,
  emptyMessage,
}: {
  index: string;
  title: string;
  description: string;
  badge: string;
  active: boolean;
  color: string;
  badgeColor: string;
  background: string;
  products: Product[];
  emptyMessage: string;
}) {
  const border = active ? color : colors.ink;
  const badgeBg = active ? color : colors.mint;
  const labelColor = active ? badgeColor : colors.ink;

  return (
    <Card variant="outlined" sx={{ ...liftCardSx(border), bgcolor: active ? background : "#fff" }}>
      <CardContent sx={{ display: "flex", flexDirection: "column", height: "100%", minHeight: 280, p: 2.5, "&:last-child": { pb: 2.5 } }}>
        <Stack direction="row" spacing={1} sx={{ alignItems: "center", justifyContent: "space-between" }}>
          <Typography sx={{ color: "text.secondary", fontSize: 12, fontWeight: 700, letterSpacing: "0.08em" }}>{index}</Typography>
          <Box sx={{ bgcolor: badgeBg, px: 1, py: 0.5 }}>
            <Typography sx={{ color: labelColor, fontSize: 11, fontWeight: 800, letterSpacing: "0.12em", textTransform: "uppercase" }}>
              {active ? badge : "Em dia"}
            </Typography>
          </Box>
        </Stack>
        <Typography component="h3" sx={{ fontSize: 22, fontWeight: 800, letterSpacing: "-0.03em", lineHeight: 1.15, mt: 2, textTransform: "uppercase" }}>
          {title}
        </Typography>
        <Typography sx={{ color: "text.secondary", fontSize: 14, mt: 1 }}>{description}</Typography>
        <Typography sx={{ fontSize: { xs: 40, md: 52 }, fontWeight: 800, letterSpacing: "-0.05em", lineHeight: 1, mt: 2 }}>
          {String(products.length).padStart(2, "0")}
        </Typography>

        {products.length === 0 ? (
          <Typography sx={{ mt: 2 }}>{emptyMessage}</Typography>
        ) : (
          <Box sx={{ maxHeight: 280, mt: 2, overflowY: "auto" }}>
            <Stack direction="row" sx={{ justifyContent: "space-between", mb: 0.5 }}>
              <Typography sx={{ color: "text.secondary", fontSize: 11, fontWeight: 800, letterSpacing: "0.12em" }}>PRODUTO</Typography>
              <Typography sx={{ color: "text.secondary", fontSize: 11, fontWeight: 800, letterSpacing: "0.12em" }}>ESTOQUE</Typography>
            </Stack>
            <Stack component="ul" sx={{ listStyle: "none", m: 0, p: 0 }}>
              {products.map((product) => (
                <Stack
                  component="li"
                  key={product.id}
                  direction="row"
                  spacing={2}
                  sx={{ alignItems: "baseline", borderTop: `1px solid ${border}`, justifyContent: "space-between", py: 1.25 }}
                >
                  <Typography sx={{ fontSize: 14, fontWeight: 800, overflowWrap: "anywhere", textTransform: "uppercase" }}>
                    {product.name}
                  </Typography>
                  <Typography sx={{ flexShrink: 0, fontSize: 14, fontWeight: 800 }}>{product.stock}</Typography>
                </Stack>
              ))}
            </Stack>
          </Box>
        )}
      </CardContent>
    </Card>
  );
}
