"use client";

import Grid from "@mui/material/Grid";

import { ProductCard } from "@/components/product-card";
import type { Product } from "@/types/product";


export default function ListAllProductSection({ data }: { data: Product[] }) {
  return (
    <Grid container spacing={3}>
      {data.map((product, index) => {
        return (
          <Grid size={{ xs: 12, sm: 6, lg: 4 }} key={product.id}>
            <ProductCard product={product} index={index} total={data.length} />
          </Grid >
        )
      })}
    </Grid>
  )
}

