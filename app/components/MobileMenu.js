"use client";
import { useRef } from "react";

// Phone-only menu. A <details> element so it opens without JavaScript; picking a link closes it.
export default function MobileMenu({ links }) {
  const el = useRef(null);
  const close = () => { if (el.current) el.current.open = false; };
  return (
    <details ref={el} className="menu">
      <summary className="pill pill-light">Menu</summary>
      <div className="menu-panel">
        {links.map(([href, text]) => <a key={href} href={href} onClick={close}>{text}</a>)}
      </div>
    </details>
  );
}
