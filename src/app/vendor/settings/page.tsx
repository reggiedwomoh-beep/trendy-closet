import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export default function VendorSettingsPage() {
  return (
    <div>
      <h1 className="font-display text-4xl">Settings</h1>
      <div className="mt-8 max-w-xl space-y-4">
        <Input defaultValue="House of Ama" className="bg-white text-[var(--primary)]" />
        <Input defaultValue="Accra, Ghana" className="bg-white text-[var(--primary)]" />
        <Input defaultValue="payouts@houseofama.com" className="bg-white text-[var(--primary)]" />
        <Button variant="accent">Save Settings</Button>
      </div>
    </div>
  );
}
