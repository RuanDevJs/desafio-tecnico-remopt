"use client";

import { Close, Search } from "@mui/icons-material";
import Box from "@mui/material/Box";
import IconButton from "@mui/material/IconButton";
import InputBase from "@mui/material/InputBase";
import { useRouter, useSearchParams } from "next/navigation";
import { type SubmitEvent, useId, useRef, useState } from "react";

import { colors } from "@/colors";

const COLLAPSED_SIZE = 48;
const EXPANDED_WIDTH = 400;
const EXPAND_MS = 460;
const EXPAND_EASING = "cubic-bezier(0.22, 1, 0.36, 1)";

export default function ProductSearch() {
  const searchParams = useSearchParams();
  const name = searchParams.get("name") ?? "";
  const [draft, setDraft] = useState<string | null>(null);
  const [expanded, setExpanded] = useState(false);
  const [collapsed, setCollapsed] = useState(false);
  const [syncedName, setSyncedName] = useState(name);
  const inputRef = useRef<HTMLInputElement>(null);
  const searchButtonRef = useRef<HTMLButtonElement>(null);
  const inputId = useId();
  const { push } = useRouter();

  if (name !== syncedName) {
    setSyncedName(name);
    setDraft(null);
    setCollapsed(false);
    setExpanded(name.length > 0);
  }

  const query = draft ?? name;
  const open = !collapsed && (expanded || name.length > 0);

  function expand() {
    setCollapsed(false);
    setExpanded(true);
    requestAnimationFrame(() => {
      inputRef.current?.focus();
    });
  }

  function collapse() {
    setDraft("");
    setExpanded(false);
    setCollapsed(true);
    searchButtonRef.current?.focus();

    if (!searchParams.has("name")) {
      return;
    }

    const params = new URLSearchParams(searchParams.toString());
    params.delete("name");
    const next = params.toString();
    push(next ? `/?${next}` : "/");
  }

  function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextName = query.trim();

    if (!nextName) {
      collapse();
      return;
    }

    setDraft(nextName);
    setCollapsed(false);
    setExpanded(true);

    if (nextName === name) {
      return;
    }

    const params = new URLSearchParams(searchParams.toString());
    params.set("name", nextName);
    push(`/?${params.toString()}`);
  }

  return (
    <Box
      component="form"
      role="search"
      onSubmit={handleSubmit}
      onKeyDown={(event) => {
        if (event.key === "Escape" && open) {
          event.preventDefault();
          collapse();
        }
      }}
      sx={{ mb: 2.5, width: "100%" }}
    >
      <Box
        sx={{
          alignItems: "center",
          bgcolor: open ? "background.paper" : "transparent",
          border: `2px solid ${colors.ink}`,
          boxShadow: open ? `6px 6px 0 ${colors.ink}` : `4px 4px 0 ${colors.ink}`,
          boxSizing: "border-box",
          display: "flex",
          height: COLLAPSED_SIZE,
          maxWidth: "100%",
          overflow: "hidden",
          transition: `width ${EXPAND_MS}ms ${EXPAND_EASING}, box-shadow 180ms ease, background-color 180ms ease, transform 180ms ease`,
          width: open ? { xs: "100%", sm: EXPANDED_WIDTH } : COLLAPSED_SIZE,
          "@media (prefers-reduced-motion: reduce)": {
            transition: "none",
          },
          "&:hover": {
            bgcolor: open ? "background.paper" : colors.mint,
            boxShadow: `6px 6px 0 ${colors.ink}`,
            transform: open ? "none" : "translate3d(-1px, -1px, 0)",
          },
          "&:focus-within": {
            boxShadow: `6px 6px 0 ${colors.ink}`,
          },
        }}
      >
        <IconButton
          ref={searchButtonRef}
          type="button"
          aria-label="Pesquisar produtos"
          aria-expanded={open}
          aria-controls={inputId}
          disableRipple
          onClick={expand}
          sx={{
            bgcolor: open ? colors.mint : "transparent",
            borderRadius: 0,
            borderRight: "2px solid",
            borderRightColor: open ? colors.ink : "transparent",
            color: colors.ink,
            flexShrink: 0,
            height: COLLAPSED_SIZE - 4,
            transition: "background-color 180ms ease, border-color 180ms ease",
            width: COLLAPSED_SIZE - 4,
            "&:hover": {
              bgcolor: colors.mint,
            },
          }}
        >
          <Search sx={{ fontSize: 22 }} />
        </IconButton>

        <InputBase
          id={inputId}
          inputRef={inputRef}
          value={query}
          placeholder="NOME DO PRODUTO"
          onChange={(event) => setDraft(event.target.value)}
          inputProps={{
            "aria-label": "Nome do produto",
            autoCapitalize: "off",
            autoComplete: "off",
            autoCorrect: "off",
            spellCheck: "false",
            tabIndex: open ? 0 : -1,
          }}
          sx={{
            color: colors.ink,
            flex: 1,
            fontSize: 13,
            fontWeight: 700,
            letterSpacing: "0.1em",
            minWidth: 0,
            opacity: open ? 1 : 0,
            px: 1.5,
            transition: open ? "opacity 200ms ease 150ms" : "opacity 90ms ease",
            "& input": {
              p: 0,
              "&::placeholder": {
                color: colors.muted,
                fontWeight: 700,
                letterSpacing: "0.1em",
                opacity: 1,
              },
            },
          }}
        />

        <IconButton
          type="button"
          aria-label="Limpar pesquisa e fechar"
          aria-hidden={!open}
          disableRipple
          tabIndex={open ? 0 : -1}
          onClick={collapse}
          sx={{
            borderLeft: `2px solid ${colors.ink}`,
            borderRadius: 0,
            color: colors.ink,
            flexShrink: 0,
            height: COLLAPSED_SIZE - 4,
            opacity: open ? 1 : 0,
            pointerEvents: open ? "auto" : "none",
            transition: open
              ? "opacity 200ms ease 170ms, background-color 150ms ease"
              : "opacity 90ms ease, background-color 150ms ease",
            width: COLLAPSED_SIZE - 4,
            "&:hover": {
              bgcolor: colors.mint,
            },
          }}
        >
          <Close sx={{ fontSize: 18 }} />
        </IconButton>
      </Box>
    </Box>
  );
}
