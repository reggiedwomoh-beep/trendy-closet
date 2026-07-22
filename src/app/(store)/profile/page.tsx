"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { formatCurrency, cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";

const tabs = [
  "Personal Information",
  "Addresses",
  "Wishlist",
  "Saved Cards",
  "Orders",
  "Rewards",
  "Referral Earnings",
  "Notifications",
  "Fashion Preferences",
] as const;

type LoyaltyTier = { name: string; points: number; perks: string[] };
type ReferralStats = {
  code: string;
  invited: number;
  converted: number;
  earnings: number;
  points: number;
};

export default function ProfilePage() {
  const [tab, setTab] = useState<(typeof tabs)[number]>("Personal Information");
  const [loyaltyTiers, setLoyaltyTiers] = useState<LoyaltyTier[]>([]);
  const [referralStats, setReferralStats] = useState<ReferralStats>({
    code: "TRENDY-WELCOME",
    invited: 0,
    converted: 0,
    earnings: 0,
    points: 0,
  });

  useEffect(() => {
    const supabase = createClient();
    void Promise.all([
      supabase.from("site_settings").select("value").eq("key", "loyalty_tiers").maybeSingle(),
      supabase.from("referrals").select("*").limit(1).maybeSingle(),
    ]).then(([tiersResult, referralResult]) => {
      const tiers = tiersResult.data?.value as LoyaltyTier[] | undefined;
      if (tiers) setLoyaltyTiers(tiers);
      if (referralResult.data) {
        setReferralStats({
          code: referralResult.data.code,
          invited: referralResult.data.invited,
          converted: referralResult.data.converted,
          earnings: Number(referralResult.data.earnings),
          points: referralResult.data.points,
        });
      }
    });
  }, []);

  return (
    <div className="mx-auto max-w-7xl px-4 py-14 md:px-6">
      <h1 className="font-display text-5xl">Profile</h1>
      <p className="mt-3 text-[var(--muted)]">
        Your fashion identity, rewards, and account controls in one luxury dashboard.
      </p>

      <div className="mt-10 grid gap-8 lg:grid-cols-[240px_1fr]">
        <aside className="space-y-1">
          {tabs.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setTab(item)}
              className={cn(
                "block w-full px-4 py-3 text-left text-sm transition",
                tab === item ? "bg-[var(--primary)] text-white" : "hover:bg-black/5"
              )}
            >
              {item}
            </button>
          ))}
        </aside>

        <section className="border border-black/10 bg-white/70 p-6 md:p-8">
          {tab === "Personal Information" && (
            <div className="grid gap-4 md:grid-cols-2">
              <Input defaultValue="Ama Boateng" />
              <Input defaultValue="ama@example.com" />
              <Input defaultValue="+233 20 000 0000" />
              <Input defaultValue="Accra, Ghana" />
              <Button className="w-fit md:col-span-2">Save Changes</Button>
            </div>
          )}

          {tab === "Addresses" && (
            <div className="space-y-4">
              {[
                "Home · 12 Independence Ave, East Legon",
                "Office · Airport Residential, Accra",
              ].map((address) => (
                <div key={address} className="border border-black/10 p-4">
                  {address}
                </div>
              ))}
            </div>
          )}

          {tab === "Rewards" && (
            <div>
              <p className="font-display text-3xl">Loyalty Program</p>
              <p className="mt-2 text-[var(--muted)]">
                Current points: {referralStats.points} · Tier: Insider
              </p>
              <div className="mt-6 grid gap-3 md:grid-cols-2">
                {loyaltyTiers.map((tier) => (
                  <div key={tier.name} className="border border-black/10 p-5">
                    <p className="font-display text-2xl">{tier.name}</p>
                    <p className="mt-1 text-sm text-[var(--muted)]">{tier.points}+ points</p>
                    <ul className="mt-3 space-y-1 text-sm">
                      {tier.perks.map((perk) => (
                        <li key={perk}>· {perk}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          )}

          {tab === "Referral Earnings" && (
            <div>
              <p className="font-display text-3xl">Referral Hub</p>
              <p className="mt-2 text-sm">Code: {referralStats.code}</p>
              <div className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-4">
                <Stat label="Invited" value={referralStats.invited} />
                <Stat label="Converted" value={referralStats.converted} />
                <Stat label="Earnings" value={formatCurrency(referralStats.earnings)} />
                <Stat label="Points" value={referralStats.points} />
              </div>
            </div>
          )}

          {tab === "Fashion Preferences" && (
            <div className="space-y-4">
              <p className="text-[var(--muted)]">
                Style profile for AI stylist and fashion quiz recommendations.
              </p>
              <div className="flex flex-wrap gap-2">
                {["Minimal", "Streetwear", "Luxury", "Business Casual", "Bold Prints"].map(
                  (tag) => (
                    <span key={tag} className="border border-black/10 px-3 py-2 text-sm">
                      {tag}
                    </span>
                  )
                )}
              </div>
              <Button>Retake Fashion Quiz</Button>
            </div>
          )}

          {!["Personal Information", "Addresses", "Rewards", "Referral Earnings", "Fashion Preferences"].includes(
            tab
          ) && (
            <div>
              <p className="font-display text-3xl">{tab}</p>
              <p className="mt-3 text-[var(--muted)]">
                Connected to Supabase. Full auth-bound account data lands with Phase 3 authentication.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

function Stat({ label, value }: { label: string; value: string | number }) {
  return (
    <div className="border border-black/10 p-4">
      <p className="text-[11px] uppercase tracking-[0.16em] text-[var(--muted)]">{label}</p>
      <p className="mt-2 font-display text-3xl">{value}</p>
    </div>
  );
}
