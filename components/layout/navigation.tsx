"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { navigation } from "@/data/navigation";
import { GlassPanel } from "@/components/ui/glass-panel";
import { useUIStore } from "@/lib/store";

export function Navigation() {
  const navVisible = useUIStore((s) => s.navVisible);
  const setNavVisible = useUIStore((s) => s.setNavVisible);
  const [enteredSystem, setEnteredSystem] = useState(false);
  const lastScrollY = useRef(0);

  useEffect(() => {
    // Nav only appears once the visitor has scrolled past the boot/hero
    // sequence — per Part 2, navigation should not appear immediately.
    const onScroll = () => {
      const y = window.scrollY;
      const viewportHeight = window.innerHeight;

      if (y > viewportHeight * 0.6) {
        setEnteredSystem(true);
      }

      if (y > lastScrollY.current && y > 200) {
        setNavVisible(false); // scrolling down -> hide
      } else {
        setNavVisible(true); // scrolling up -> show
      }
      lastScrollY.current = y;
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [setNavVisible]);

  return (
    <AnimatePresence>
      {enteredSystem && navVisible && (
        <motion.header
          initial={{ y: -80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: -80, opacity: 0 }}
          transition={{ type: "spring", stiffness: 300, damping: 30 }}
          className="fixed left-1/2 top-24 z-50 -translate-x-1/2"
        >
          <GlassPanel radius="panel" className="flex items-center gap-8 px-24 py-8">
            <nav className="flex items-center gap-16">
              {navigation.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  className="text-caption text-text-secondary transition-colors hover:text-text-primary"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </GlassPanel>
        </motion.header>
      )}
    </AnimatePresence>
  );
}
