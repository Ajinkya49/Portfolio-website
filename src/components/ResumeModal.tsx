import { useEffect } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Download, X } from 'lucide-react';
import { PROFILE } from '../data/portfolio';

interface ResumeModalProps {
  open: boolean;
  onClose: () => void;
}

export function ResumeModal({ open, onClose }: ResumeModalProps) {
  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Resume preview for Ajinkya Babasaheb Kamble"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141311]/75 p-4 sm:p-8 backdrop-blur-xs"
        >
          <motion.div
            initial={{ opacity: 0, y: 14, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-[86vh] w-full max-w-4xl flex-col border hairline-border bg-[#F1EFEB] shadow-xl"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between gap-4 border-b hairline-border px-5 py-3.5">
              <div className="min-w-0">
                <h2 className="truncate text-[15px] font-medium text-[#141311]">
                  {PROFILE.fullName} — Curriculum Vitae
                </h2>
                <p className="font-mono text-[11px] text-[#5C5952]">
                  B.E. CSE · Data Engineering · Applied AI
                </p>
              </div>

              <div className="flex items-center gap-2 shrink-0">
                <a
                  href={PROFILE.resumeUrl}
                  download="Ajinkya_Babasaheb_Kamble_Resume.pdf"
                  className="inline-flex items-center gap-1.5 bg-[#141311] px-3.5 py-2 font-mono text-[11px] text-[#F1EFEB] whitespace-nowrap shrink-0 transition-colors hover:bg-[#EA4C1E]"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download PDF</span>
                </a>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  className="inline-flex h-9 w-9 items-center justify-center border hairline-border text-[#141311] transition-colors hover:bg-[#141311]/5 focus-visible:outline-2 focus-visible:outline-[#EA4C1E]"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Embedded PDF Viewer */}
            <div className="relative flex-1 bg-[#E5E2DA]">
              <iframe
                title="Ajinkya Babasaheb Kamble Resume PDF"
                src={PROFILE.resumeUrl}
                className="h-full w-full border-0"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
