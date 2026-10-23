"use client";

import { useEffect, useId, useRef, useState } from "react";
import { OS_PLATFORM, STORES, type Platform } from "../data";
import { useOS } from "../hooks/useOS";
import styles from "./OtherPlatforms.module.css";

// Menu size, used to decide whether it fits below and to keep it on screen
const MENU_HEIGHT = 260;
const MENU_WIDTH = 264;
const EDGE = 12;

/**
 * Secondary hero button that opens a small menu of the download links for
 * every platform except the one the primary button already offers.
 * `current` pins that platform (e.g. a page whose main button is always Mac);
 * otherwise it follows the visitor's OS like DownloadButton.
 */
export default function OtherPlatforms({ current }: { current?: Platform }) {
  const os = useOS();
  const primary = current ?? OS_PLATFORM[os];
  const others = STORES.filter((s) => s.platform !== primary);

  const [open, setOpen] = useState(false);
  const [openUp, setOpenUp] = useState(false);
  const [shift, setShift] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  const toggle = () => {
    if (!open && buttonRef.current) {
      // Open upwards when there's no room below the button: the viewport's
      // bottom, or the hero's when that hero clips its overflow.
      const b = buttonRef.current.getBoundingClientRect();
      const hero = buttonRef.current.closest<HTMLElement>(".page-hero");
      const heroClips = hero && getComputedStyle(hero).overflow !== "visible";
      const limit = Math.min(
        window.innerHeight,
        heroClips ? hero.getBoundingClientRect().bottom : Infinity,
      );
      setOpenUp(b.bottom + MENU_HEIGHT > limit && b.top - MENU_HEIGHT > 0);

      // The menu is centred on the button; nudge it sideways if that would
      // push it past either edge of the screen.
      const left = b.left + b.width / 2 - MENU_WIDTH / 2;
      const maxLeft = window.innerWidth - EDGE - MENU_WIDTH;
      setShift(left < EDGE ? EDGE - left : left > maxLeft ? maxLeft - left : 0);
    }
    setOpen((o) => !o);
  };

  // Close on outside click, Escape, or when focus leaves the widget
  useEffect(() => {
    if (!open) return;
    const onPointer = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        buttonRef.current?.focus();
      }
    };
    const onFocus = (e: FocusEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onPointer);
    document.addEventListener("keydown", onKey);
    document.addEventListener("focusin", onFocus);
    return () => {
      document.removeEventListener("pointerdown", onPointer);
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("focusin", onFocus);
    };
  }, [open]);

  return (
    <div ref={rootRef} className={styles.root}>
      <button
        ref={buttonRef}
        type="button"
        className={`btn btn-secondary btn-lg ${styles.trigger}`}
        aria-expanded={open}
        aria-controls={menuId}
        onClick={toggle}
      >
        Other platforms
        <svg className={styles.chevron} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      <div
        id={menuId}
        className={`${styles.menu} ${openUp ? styles.up : ""} ${open ? styles.open : ""}`}
        style={{ "--shift": `${shift}px` } as React.CSSProperties}
        inert={!open}
      >
        <p className={styles.label}>Also available on</p>
        <ul className={styles.list}>
          {others.map((store) => (
            <li key={store.platform}>
              <a
                className={styles.store}
                href={store.href}
                target="_blank"
                rel="noopener"
                onClick={() => setOpen(false)}
              >
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={store.icon} alt="" width={24} height={24} />
                <span className={styles.storeText}>
                  <span className={styles.storeSmall}>{store.small}</span>
                  <span className={styles.storeBig}>{store.big}</span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}
