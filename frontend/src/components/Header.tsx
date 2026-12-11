import { ArrowOutward, Code, ShoppingCart, ShoppingCartCheckout, ViewInArOutlined } from "@mui/icons-material";
import AppBar from "@mui/material/AppBar";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import Link from "next/link";

import { colors } from "@/colors";

const links = [
  {
    routing: "/",
    text: "CONHECER PRODUTOS",
  },
  {
    routing: "/meus-pedidos",
    text: "MEUS PEDIDOS"
  },
  {
    routing: "/meus-pedidos",
    text: "<Conhecer Ruan Vitor />"
  }
];

export function SiteHeader() {
  return (
    <AppBar
      position="sticky"
      elevation={0}
      sx={{
        bgcolor: "background.default",
        borderBottom: "2px solid",
        borderColor: colors.ink,
        color: "text.primary",
      }}
    >
      <Container maxWidth={false} sx={{ maxWidth: 1320 }}>
        <Toolbar
          disableGutters
          sx={{
            alignItems: "center",
            display: "grid",
            gap: 2,
            gridTemplateColumns: { xs: "1fr", lg: "1fr auto 1fr" },
            minHeight: 80,
            py: "1.5rem",
          }}
        >
          <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
            <Box
              sx={{
                alignItems: "center",
                display: "flex",
                height: 40,
                justifyContent: "center",
                width: 40,
              }}
            >
              <Code fontSize="large" />
            </Box>

            <Box>
              <Typography sx={{ fontSize: 18, fontWeight: 700, lineHeight: 1.2 }}>
                DESAFIO TÉCNICO
              </Typography>
              <Typography
                sx={{
                  bgcolor: colors.mint,
                  fontSize: 16,
                  fontWeight: 700,
                  letterSpacing: "0.12em",
                  lineHeight: 1.3,
                  mt: 0.25,
                  px: 0.5,
                  width: "fit-content",
                }}
              >
                REMOPT
              </Typography>
            </Box>
          </Stack>

          <Stack
            component="nav"
            direction="row"
            spacing={1.5}
            sx={{ alignItems: "center", justifySelf: { lg: "center" } }}
          >
            {links.map((label, index) => (
              <Stack key={label.routing} direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
                {index > 0 ? (
                  <Typography sx={{ color: "text.secondary", fontSize: 12 }}>/</Typography>
                ) : null}
                <Button
                  color="inherit"
                  sx={{ fontSize: 12, fontWeight: 400, letterSpacing: "0.14em", minWidth: 0, py: "5px", px: "12px", borderRadius: "5px" }}
                >
                  <Link href={label.routing} style={{ display: "block", fontSize: 12, fontWeight: 400, letterSpacing: "0.14em", textDecoration: "none", color: colors.ink }}>
                    {label.text}
                  </Link>
                </Button>
              </Stack>
            ))}
          </Stack>

          <Stack
            direction="row"
            spacing={1.5}
            sx={{ alignItems: "center", flexWrap: "nowrap", justifySelf: { lg: "end" } }}
          >
            <Button
              variant="outlined"
              endIcon={<ShoppingCart />}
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
                  transform: "translate3d(-1px,-1px,0)"
                }
              }}
            >
              Meu Carrinho
            </Button>
            <Button
              variant="outlined"
              endIcon={<ArrowOutward />}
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
                  transform: "translate3d(-1px,-1px,0)"
                }
              }}
            >
              PAINEL DO ADMINISTRADOR
            </Button>
          </Stack>
        </Toolbar>
      </Container>
    </AppBar>
  );
}
