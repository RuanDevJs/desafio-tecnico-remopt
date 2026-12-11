"use client";

import Grid from "@mui/material/Grid";

import { ProductCard } from "@/components/ProductCard";
import type { Product } from "@/types/product";

interface IProps {
  data: Product[];
}

export default function ListAllProductSection({ data }: IProps) {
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

