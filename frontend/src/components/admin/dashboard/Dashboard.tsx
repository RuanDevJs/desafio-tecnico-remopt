"use client";

import Box from "@mui/material/Box";
import Grid from "@mui/material/Grid";
import Skeleton from "@mui/material/Skeleton";
import Typography from "@mui/material/Typography";

import { biggestSaleBars, CHART_LIMIT, productSalesBars, salesByDayBars } from "@/components/admin/sales";
import SectionHeading from "@/components/admin/SectionHeading";
import useOrder from "@/hooks/useOrder";

import ChartCard from "./ChartCard";
import HorizontalBars from "./HorizontalBars";
import VerticalBars from "./VerticalBars";

const skeletonCards = Array.from({ length: 3 }, (_, index) => index);

export default function Dashboard() {
  const { findAllOrdersQuery } = useOrder();
  const { data, isLoading, isError } = findAllOrdersQuery;
  const orders = data?.data ?? [];
  const products = productSalesBars(orders);
  const days = salesByDayBars(orders);
  const sales = biggestSaleBars(orders);

  return (
    <Box component="section" role="tabpanel" id="admin-panel-grafico" aria-labelledby="admin-tab-grafico">
      <SectionHeading
        id="admin-grafico-title"
        title="Gráfico"
        description="Três leituras das vendas: produtos, dias e os maiores pedidos."
        badge={null}
      />

      {isLoading ? (
        <Grid container spacing={3}>
          {skeletonCards.map((card) => (
            <Grid key={card} size={{ xs: 12, lg: card === 2 ? 12 : 6 }}>
              <Skeleton variant="rectangular" width="100%" height={320} />
            </Grid>
          ))}
        </Grid>
      ) : isError ? (
        <Typography>Não foi possível carregar os dados de vendas.</Typography>
      ) : (
        <Grid container spacing={3}>
          <Grid size={{ xs: 12, lg: 7 }}>
            <ChartCard
              kicker="01 — VOLUME"
              title="Produtos mais vendidos"
              description="Unidades vendidas de cada produto. O destaque marca o maior volume."
              note={products.total > CHART_LIMIT ? `Exibindo os ${CHART_LIMIT} produtos com maior volume.` : null}
            >
              <HorizontalBars items={products.bars} emptyMessage="Ainda não há unidades vendidas." />
            </ChartCard>
          </Grid>
          <Grid size={{ xs: 12, lg: 5 }}>
            <ChartCard
              kicker="02 — MOVIMENTO"
              title="Dias com mais vendas"
              description="Quantidade de vendas em cada dia. A barra em destaque é o dia de maior movimento."
              note={null}
            >
              <VerticalBars items={days} emptyMessage="Ainda não há vendas para agrupar por dia." />
            </ChartCard>
          </Grid>
          <Grid size={{ xs: 12 }}>
            <ChartCard
              kicker="03 — VALOR"
              title="Maiores vendas"
              description="Pedidos com os maiores valores, em reais."
              note={sales.total > CHART_LIMIT ? `Exibindo os ${CHART_LIMIT} maiores pedidos.` : null}
            >
              <HorizontalBars items={sales.bars} emptyMessage="Ainda não há pedidos para comparar." />
            </ChartCard>
          </Grid>
        </Grid>
      )}
    </Box>
  );
}
