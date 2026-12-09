import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { PROFILE, ROOMS } from '../data/portfolio';
import type { RoomProgressState } from '../utils/navigation';

interface HeaderProps {
  roomProgress: RoomProgressState;
  onOpenResume: () => void;
}

export function Header({ roomProgress, onOpenResume }: HeaderProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const navRooms = ROOMS.filter((r) => r.navVisible);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  const handleNavClick = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 h-[60px] w-full border-b hairline-border bg-[#F1EFEB]/92 backdrop-blur-md">
        <div className="mx-auto flex h-full w-full items-center justify-between gap-8 px-5 sm:px-8 lg:px-10">
          {/* Zone 1: Single-line brand wordmark */}
          <a
            href="#hall"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('hall');
            }}
            className="text-[15px] font-medium tracking-tight text-[#141311] whitespace-nowrap shrink-0 transition-opacity hover:opacity-70 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA4C1E]"
          >
            {PROFILE.shortName}
          </a>

          {/* Zone 2: Clean single-line navigation links */}
          <nav
            aria-label="Primary"
            className="hidden md:flex items-center gap-7 text-[14px] text-[#5C5952]"
          >
            {navRooms.map((room) => {
              const isActive = roomProgress.activeRoom.id === room.id;
              return (
                <a
                  key={room.id}
                  href={`#${room.id}`}
                  aria-current={isActive ? 'location' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(room.id);
                  }}
                  className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#EA4C1E] ${
                    isActive
                      ? 'text-[#141311] font-medium'
                      : 'hover:text-[#141311]'
                  }`}
                >
                  {room.label}
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-underline"
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-x-0 -bottom-[2px] h-[1.5px] bg-[#EA4C1E]"
                    />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: Architectural room progress ruler (desktop) / menu trigger (mobile) */}
          <div className="flex items-center gap-4 shrink-0">
            <div
              aria-hidden="true"
              className="hidden lg:flex items-center gap-3 font-mono text-[11px] text-[#5C5952] select-none"
            >
              <span className="w-[96px] text-right truncate text-[#141311]">
                {roomProgress.activeRoom.label}
              </span>
              <div className="relative flex h-4 w-[108px] items-center">
                <div className="h-[1px] w-full bg-[#141311]/25" />
                {ROOMS.map((room, idx) => {
                  const pct = (idx / Math.max(1, ROOMS.length - 1)) * 100;
                  return (
                    <span
                      key={room.id}
                      style={{ left: `${pct}%` }}
                      className="absolute top-1/2 h-2 w-[1px] -translate-y-1/2 bg-[#141311]/35"
                    />
                  );
                })}
                <motion.span
                  animate={{ left: `${roomProgress.progressRatio * 100}%` }}
                  transition={{ type: 'spring', stiffness: 280, damping: 30 }}
                  className="absolute top-1/2 h-[7px] w-[7px] -translate-x-1/2 -translate-y-1/2 bg-[#EA4C1E]"
                />
              </div>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
              aria-expanded={mobileOpen}
              className="inline-flex md:hidden h-10 w-10 items-center justify-center border hairline-border text-[#141311] transition-colors hover:bg-[#141311]/5 focus-visible:outline-2 focus-visible:outline-[#EA4C1E]"
            >
              {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>
      </header>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-x-0 top-[60px] z-30 border-b hairline-border bg-[#F1EFEB] px-5 py-6 shadow-sm md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
              {ROOMS.map((room) => (
                <a
                  key={room.id}
                  href={`#${room.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleNavClick(room.id);
                  }}
                  className="flex items-center justify-between py-2 text-[15px] font-medium text-[#141311] border-b hairline-border last:border-b-0"
                >
                  <span>{room.label}</span>
                  <span className="font-mono text-[11px] text-[#5C5952]">
                    #{room.id}
                  </span>
                </a>
              ))}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenResume();
                }}
                className="mt-2 w-full bg-[#141311] px-4 py-3 text-left font-mono text-[12px] text-[#F1EFEB] transition-colors hover:bg-[#EA4C1E]"
              >
                View Resume / CV ↗
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
