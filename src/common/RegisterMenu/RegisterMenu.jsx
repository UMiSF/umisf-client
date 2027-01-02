import React, { useId, useState } from "react";
import Menu from "@mui/material/Menu";
import MenuItem from "@mui/material/MenuItem";
import { REGISTRATIONS_OPEN, REGISTRATION_FORMS } from "../../constants/registrations";

const MENU_ITEM_STYLE = {
  minHeight: 48,
  fontFamily: "var(--site-body)",
  fontSize: "1rem",
  fontWeight: 500,
  color: "var(--site-ink)",
  whiteSpace: "normal",
  "&:focus-visible": { outline: "3px solid var(--site-primary)", outlineOffset: "-3px" },
  "&:hover": { color: "var(--site-primary)", textDecoration: "none" },
};

// A "Register" button that opens the list of registration forms.
const RegisterMenu = ({ className, align = "left", opensUpward = false }) => {
  const menuId = useId();
  const [anchor, setAnchor] = useState(null);
  const isOpen = Boolean(anchor);
  const closeMenu = () => setAnchor(null);

  return (
    <>
      <button
        type="button"
        className={className}
        onClick={(event) => setAnchor(event.currentTarget)}
        aria-controls={isOpen ? menuId : undefined}
        aria-haspopup="true"
        aria-expanded={isOpen}
      >
        Register
      </button>
      <Menu
        id={menuId}
        anchorEl={anchor}
        open={isOpen}
        onClose={closeMenu}
        anchorOrigin={{ horizontal: align, vertical: opensUpward ? "top" : "bottom" }}
        transformOrigin={{ horizontal: align, vertical: opensUpward ? "bottom" : "top" }}
        PaperProps={{ sx: { mt: opensUpward ? -1 : 1, borderRadius: "8px", maxWidth: "calc(100vw - 32px)" } }}
      >
        {Object.entries(REGISTRATION_FORMS).map(([key, { label, url }]) => {
          const isClosed = key === "universityTeam" && !REGISTRATIONS_OPEN;
          return isClosed ? (
            <MenuItem key={key} disabled sx={MENU_ITEM_STYLE}>
              {label} (Closed)
            </MenuItem>
          ) : (
            <MenuItem
              key={key}
              component="a"
              href={url}
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
              sx={MENU_ITEM_STYLE}
            >
              {label}
            </MenuItem>
          );
        })}
      </Menu>
    </>
  );
};

export default RegisterMenu;
