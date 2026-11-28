import { Menu, X } from "lucide-react";
import { useState } from "react";
import { navigation } from "../data/siteContent";

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="navbar" aria-label="Main navigation">
      <a className="nav-mark" href="#home" aria-label="Back to top">
        GPS<span>.</span>
      </a>
      <button
        className="mobile-menu-button"
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X size={21} /> : <Menu size={21} />}
      </button>
      <div className={`nav-links${open ? " nav-links-open" : ""}`}>
        {navigation.map((item) => (
          <a key={item.href} href={item.href} onClick={() => setOpen(false)}>
            {item.label}
          </a>
        ))}
      </div>
    </nav>
  );
}
