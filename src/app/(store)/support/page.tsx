import type { Metadata } from "next";
import { getSupportTickets } from "@/lib/data/catalog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export const metadata: Metadata = {
  title: "Support",
};

export const dynamic = "force-dynamic";

export default async function SupportPage() {
  const tickets = await getSupportTickets();

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6">
      <h1 className="font-display text-5xl">Support</h1>
      <p className="mt-3 max-w-2xl text-[var(--muted)]">
        Premium concierge support for orders, returns, vendors, and account help.
      </p>

      <div className="mt-10 grid gap-8 lg:grid-cols-[1fr_1fr]">
        <form className="space-y-4 border border-black/10 bg-white/70 p-6">
          <h2 className="font-display text-2xl">Open a Ticket</h2>
          <Input placeholder="Subject" />
          <textarea
            className="min-h-36 w-full border border-black/10 bg-white px-4 py-3 text-sm outline-none focus:border-[var(--accent)]"
            placeholder="How can we help?"
          />
          <Button type="button">Submit Ticket</Button>
        </form>

        <div className="space-y-3">
          <h2 className="font-display text-2xl">Recent Tickets</h2>
          {tickets.map((ticket) => (
            <article key={ticket.id} className="border border-black/10 bg-white/60 p-4">
              <div className="flex items-center justify-between gap-3">
                <p className="font-medium">{ticket.subject}</p>
                <span className="text-xs uppercase tracking-[0.14em]">{ticket.status}</span>
              </div>
              <p className="mt-2 text-xs text-[var(--muted)]">
                Priority: {ticket.priority} · Updated{" "}
                {new Date(ticket.lastUpdate).toLocaleDateString()}
              </p>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
}
