"use client";

import Box from "@mui/material/Box";
import InputAdornment from "@mui/material/InputAdornment";
import Stack from "@mui/material/Stack";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";

import { colors } from "@/colors";

import type { ProductFormErrors, ProductFormValues } from "./product-form";

const fieldSx = {
  "& .MuiInputLabel-root": {
    fontWeight: 700,
  },
  "& .MuiOutlinedInput-root": {
    fontWeight: 600,
  },
  "& .MuiFormHelperText-root": {
    fontWeight: 600,
    mx: 0,
  },
};

type ProductFormFieldsProps = {
  idPrefix: string;
  values: ProductFormValues;
  errors: ProductFormErrors;
  disabled: boolean;
  labels: {
    name: string;
    stock: string;
    price: string;
  };
  autoFocusName: boolean;
  onChange: (field: keyof ProductFormValues, value: string) => void;
  onPriceBlur: () => void;
};

export default function ProductFormFields({
  idPrefix,
  values,
  errors,
  disabled,
  labels,
  autoFocusName,
  onChange,
  onPriceBlur,
}: ProductFormFieldsProps) {
  const stockValue = /^\d+$/.test(values.stock) ? Number(values.stock) : null;

  return (
    <Stack spacing={3.5}>
      <TextField
        id={`${idPrefix}-name`}
        name="name"
        label={labels.name}
        value={values.name}
        disabled={disabled}
        required
        fullWidth
        autoFocus={autoFocusName}
        error={Boolean(errors.name)}
        helperText={errors.name ?? "Mínimo de 5 caracteres."}
        onChange={(event) => onChange("name", event.target.value)}
        slotProps={{ htmlInput: { maxLength: 255, autoComplete: "off" } }}
        sx={fieldSx}
      />
      <TextField
        id={`${idPrefix}-stock`}
        name="stock"
        label={labels.stock}
        value={values.stock}
        disabled={disabled}
        required
        fullWidth
        error={Boolean(errors.stock)}
        helperText={errors.stock ?? "Unidades disponíveis."}
        onChange={(event) => onChange("stock", event.target.value)}
        slotProps={{ htmlInput: { inputMode: "numeric", autoComplete: "off" } }}
        sx={fieldSx}
      />
      <TextField
        id={`${idPrefix}-price`}
        name="price"
        label={labels.price}
        value={values.price}
        disabled={disabled}
        required
        fullWidth
        error={Boolean(errors.price)}
        helperText={errors.price ?? "Use vírgula ou ponto. Ex.: 22,90"}
        onChange={(event) => onChange("price", event.target.value)}
        onBlur={onPriceBlur}
        slotProps={{
          htmlInput: { inputMode: "decimal", autoComplete: "off" },
          input: {
            startAdornment: (
              <InputAdornment position="start" sx={{ "& p": { fontWeight: 800 } }}>
                R$
              </InputAdornment>
            ),
          },
        }}
        sx={{ ...fieldSx, mt: 1 }}
      />

      {stockValue !== null ? (
        <Box sx={{ bgcolor: stockValue > 0 ? colors.mint : "#f02222da", py: 1.25, textAlign: "center" }}>
          <Typography
            sx={{
              color: stockValue > 0 ? colors.ink : "#fff",
              fontSize: 13,
              fontWeight: 800,
              letterSpacing: "0.16em",
            }}
          >
            {stockValue > 0 ? "EM ESTOQUE" : "ESGOTADO"}
          </Typography>
        </Box>
      ) : null}
    </Stack>
  );
}
