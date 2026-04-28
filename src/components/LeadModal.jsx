import React from "react";
import {
  Dialog,
  DialogPortal,
  DialogOverlay,
} from "@/components/ui/dialog";
import * as DialogPrimitive from "@radix-ui/react-dialog";
import LeadForm from "./LeadForm";
import { Sparkles, X } from "lucide-react";

export default function LeadModal({ open, onOpenChange }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogPortal>
        <DialogOverlay />
        <DialogPrimitive.Content
          onInteractOutside={(e) => e.preventDefault()}
          className="fixed left-1/2 top-4 sm:top-8 z-50 w-[calc(100vw-1rem)] sm:w-full sm:max-w-[460px] -translate-x-1/2 max-h-[calc(100vh-2rem)] overflow-y-auto rounded-lg bg-background shadow-2xl border-0 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95"
        >
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            aria-label="Close"
            className="absolute right-3 top-3 z-50 inline-flex h-10 w-10 items-center justify-center rounded-full bg-white text-primary shadow-xl ring-2 ring-white transition hover:bg-secondary focus:outline-none focus:ring-2 focus:ring-secondary"
          >
            <X className="h-5 w-5" strokeWidth={3} />
          </button>

          <div className="bg-primary px-6 pt-5 pb-5 text-white relative overflow-hidden">
            <div className="absolute -top-12 -right-12 w-40 h-40 rounded-full bg-secondary/10 blur-3xl pointer-events-none" />
            <div className="relative pr-12">
              <div className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-secondary bg-secondary/10 border border-secondary/30 px-2.5 py-1 rounded-full mb-2">
                <Sparkles className="w-3 h-3" />
                Free Counselling
              </div>
              <DialogPrimitive.Title className="text-lg sm:text-xl font-bold text-white text-left leading-snug">
                Compare 100+ universities in 60 seconds
              </DialogPrimitive.Title>
              <DialogPrimitive.Description className="text-white/70 text-left text-sm mt-1.5 leading-snug">
                Get matched with the right online degree, university and EMI plan — at zero cost.
              </DialogPrimitive.Description>
            </div>
          </div>

          <div className="px-6 py-5 bg-white">
            <LeadForm onSuccess={() => onOpenChange(false)} />
          </div>
        </DialogPrimitive.Content>
      </DialogPortal>
    </Dialog>
  );
}
