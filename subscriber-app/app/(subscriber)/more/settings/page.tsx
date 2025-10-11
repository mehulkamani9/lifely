'use client';

import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Button } from '@/components/ui/button';
import { ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { ROUTES } from '@/lib/routes';

export default function SettingsPage() {
  return (
    <div className="space-y-6 pb-24">
      <header>
        <h1 className="text-2xl font-bold text-foreground">Settings</h1>
        <p className="text-sm text-muted-foreground">
          Manage your preferences and account
        </p>
      </header>

      {/* Modes Section */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Active Modes</h2>
        <div className="space-y-4 bg-card rounded-lg p-4">
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="travel-mode">Travel Mode</Label>
              <p className="text-sm text-muted-foreground">
                Adjust protocol for travel days
              </p>
            </div>
            <Switch id="travel-mode" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="farali-mode">Farali Mode</Label>
              <p className="text-sm text-muted-foreground">
                Show only Farali-compliant options
              </p>
            </div>
            <Switch id="farali-mode" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <Label htmlFor="flare-mode">Flare Mode</Label>
              <p className="text-sm text-muted-foreground">
                Activate simplified protocol
              </p>
            </div>
            <Switch id="flare-mode" />
          </div>
        </div>
        <Link href={ROUTES.MORE_SETTINGS_MODES}>
          <Button variant="outline" className="w-full">
            Advanced Mode Settings
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </Link>
      </section>

      {/* Notifications */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Notifications</h2>
        <div className="space-y-4 bg-card rounded-lg p-4">
          <div className="flex items-center justify-between">
            <Label htmlFor="dose-reminders">Dose Reminders</Label>
            <Switch id="dose-reminders" defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="meal-reminders">Meal Reminders</Label>
            <Switch id="meal-reminders" defaultChecked />
          </div>
          <div className="flex items-center justify-between">
            <Label htmlFor="counselor-messages">Counselor Messages</Label>
            <Switch id="counselor-messages" defaultChecked />
          </div>
        </div>
      </section>

      {/* Language */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Language</h2>
        <div className="bg-card rounded-lg p-4">
          <select className="w-full p-2 border rounded">
            <option value="en">English</option>
            <option value="hi">हिंदी (Hindi)</option>
            <option value="gu">ગુજરાતી (Gujarati)</option>
          </select>
        </div>
      </section>

      {/* Account */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold">Account</h2>
        <Link href={ROUTES.MORE_SETTINGS_ACCOUNT}>
          <Button variant="outline" className="w-full justify-between">
            Account Details
            <ChevronRight className="w-4 h-4" />
          </Button>
        </Link>
        <Button variant="outline" className="w-full justify-between text-destructive">
          Sign Out
        </Button>
      </section>
    </div>
  );
}
