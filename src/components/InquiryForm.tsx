"use client";

import { useState, type FormEvent } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CalendarCheck, CheckCircle2 } from "lucide-react";

const slots = ["9:00 AM", "11:00 AM", "1:00 PM", "3:30 PM", "5:00 PM"];

export default function InquiryForm({ propertyTitle, agentName }: { propertyTitle: string; agentName: string }) {
  const [sent, setSent] = useState(false);
  const [slot, setSlot] = useState(slots[1]);
  const [date, setDate] = useState("");
  const [name, setName] = useState("");

  const submit = (e: FormEvent) => {
    e.preventDefault();
    // Replace with a POST to your CRM / lead endpoint.
    setSent(true);
  };

  const input = "w-full rounded-lg border border-black/10 bg-alabaster px-4 py-3 text-sm outline-none focus:border-gold";

  return (
    <div className="rounded-2xl border border-gold/40 bg-white p-6 shadow-[0_10px_40px_rgba(11,15,23,0.08)]">
      <AnimatePresence mode="wait">
        {sent ? (
          <motion.div key="ok" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="py-8 text-center">
            <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.1 }}>
              <CheckCircle2 className="mx-auto text-gold" size={52} />
            </motion.div>
            <h3 className="mt-4 font-serif text-2xl">Request received</h3>
            <p className="mt-2 text-sm text-slate">
              {agentName} will confirm your private viewing of {propertyTitle}{date ? ` on ${date}` : ""} at {slot}{name ? `, ${name.split(" ")[0]}` : ""}.
            </p>
          </motion.div>
        ) : (
          <motion.form key="form" onSubmit={submit} exit={{ opacity: 0 }} className="space-y-4">
            <div className="flex items-center gap-2">
              <CalendarCheck className="text-gold" size={20} />
              <h3 className="font-serif text-2xl">Request a private viewing</h3>
            </div>
            <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" aria-label="Full name" className={input} />
            <input required type="email" placeholder="Email" aria-label="Email" className={input} />
            <input type="tel" placeholder="Phone (optional)" aria-label="Phone" className={input} />
            <input required type="date" value={date} onChange={(e) => setDate(e.target.value)} aria-label="Preferred date" className={input} />
            <div role="radiogroup" aria-label="Time slot" className="flex flex-wrap gap-2">
              {slots.map((s) => (
                <button
                  type="button"
                  key={s}
                  role="radio"
                  aria-checked={slot === s}
                  onClick={() => setSlot(s)}
                  className={`rounded-full border px-4 py-2 text-xs font-medium transition ${slot === s ? "border-gold bg-gold text-obsidian" : "border-black/10 text-slate hover:border-gold"}`}
                >
                  {s}
                </button>
              ))}
            </div>
            <textarea rows={3} placeholder="Anything we should prepare?" aria-label="Message" className={input} />
            <button className="w-full rounded-full bg-obsidian py-3.5 text-sm font-semibold text-gold transition hover:bg-black">Request viewing</button>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
