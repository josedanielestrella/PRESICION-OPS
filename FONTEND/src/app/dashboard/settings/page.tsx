"use client";

import { useEffect, useState } from "react";
import { User, Bell, CreditCard, Shield, Save } from "lucide-react";
import { DashboardService } from "@/modules/dashboard/services/dashboard.service";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Api } from "@/shared/global/Global";
import { toast } from "react-toastify";

export default function SettingsPage() {
  const [profile, setProfile] = useState({ name: "", lName: "", email: "", avatar: "" });
  const [settings, setSettings] = useState({
    darkMode: false, notifications: true, emailAlerts: true,
    timezone: "America/New_York", dateFormat: "MM/DD/YYYY", weekStartsOn: 0,
  });
  const [passwords, setPasswords] = useState({ current_password: "", password: "", confirm_password: "" });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const load = async () => {
      try {
        const [profileRes, settingsRes] = await Promise.all([
          Api.get("/auth/profile"),
          DashboardService.getSettings(),
        ]);
        const u = profileRes.data;
        setProfile({ name: u.name, lName: u.lName, email: u.email, avatar: u.avatar || "" });
        if (settingsRes) setSettings(settingsRes);
      } catch {}
      setLoading(false);
    };
    load();
  }, []);

  const saveProfile = async () => {
    try {
      await DashboardService.updateProfile({ name: profile.name, lName: profile.lName });
      toast.success("Profile updated");
    } catch { toast.error("Failed to update profile"); }
  };

  const saveSettings = async () => {
    try {
      await DashboardService.updateSettings(settings);
      toast.success("Settings saved");
    } catch { toast.error("Failed to save settings"); }
  };

  const changePassword = async (e: React.FormEvent) => {
    e.preventDefault();
    if (passwords.password !== passwords.confirm_password) {
      toast.error("Passwords don't match");
      return;
    }
    try {
      await Api.patch("/auth/update-password", {
        current_password: passwords.current_password,
        password: passwords.password,
      });
      toast.success("Password updated");
      setPasswords({ current_password: "", password: "", confirm_password: "" });
    } catch { toast.error("Failed to update password"); }
  };

  const openBilling = async () => {
    try {
      const res = await DashboardService.openBillingPortal();
      if (res?.url) window.location.href = res.url;
    } catch {
      // If no subscription, go to checkout
      try {
        const res = await DashboardService.createCheckout();
        if (res?.url) window.location.href = res.url;
      } catch { toast.error("Billing not available"); }
    }
  };

  if (loading) {
    return <div className="space-y-6 animate-pulse"><div className="h-8 w-48 bg-gray-200 rounded" /><div className="h-96 bg-gray-200 rounded-xl" /></div>;
  }

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-[#002F49]">Settings</h1>

      <Tabs defaultValue="profile">
        <TabsList className="bg-gray-100">
          <TabsTrigger value="profile" className="flex items-center gap-1.5"><User size={14} /> Profile</TabsTrigger>
          <TabsTrigger value="preferences" className="flex items-center gap-1.5"><Bell size={14} /> Preferences</TabsTrigger>
          <TabsTrigger value="security" className="flex items-center gap-1.5"><Shield size={14} /> Security</TabsTrigger>
          <TabsTrigger value="billing" className="flex items-center gap-1.5"><CreditCard size={14} /> Billing</TabsTrigger>
        </TabsList>

        {/* Profile Tab */}
        <TabsContent value="profile">
          <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-4">
            <h2 className="text-lg font-semibold text-[#002F49]">Profile Information</h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div><Label>First Name</Label><Input value={profile.name} onChange={(e) => setProfile({ ...profile, name: e.target.value })} /></div>
              <div><Label>Last Name</Label><Input value={profile.lName} onChange={(e) => setProfile({ ...profile, lName: e.target.value })} /></div>
            </div>
            <div><Label>Email</Label><Input value={profile.email} disabled className="bg-gray-50" /></div>
            <button onClick={saveProfile} className="flex items-center gap-2 bg-[#002F49] text-white px-4 py-2 rounded-lg hover:bg-[#003d5c] text-sm font-medium">
              <Save size={14} /> Save Profile
            </button>
          </div>
        </TabsContent>

        {/* Preferences Tab */}
        <TabsContent value="preferences">
          <div className="bg-white rounded-xl border border-gray-200 p-6 space-y-6">
            <h2 className="text-lg font-semibold text-[#002F49]">Preferences</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Push Notifications</p>
                  <p className="text-xs text-gray-400">Receive in-app notifications</p>
                </div>
                <Switch checked={settings.notifications} onCheckedChange={(v) => setSettings({ ...settings, notifications: v })} />
              </div>
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-sm font-medium">Email Alerts</p>
                  <p className="text-xs text-gray-400">Receive email notifications</p>
                </div>
                <Switch checked={settings.emailAlerts} onCheckedChange={(v) => setSettings({ ...settings, emailAlerts: v })} />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <Label>Timezone</Label>
                  <Select value={settings.timezone} onValueChange={(v) => setSettings({ ...settings, timezone: v })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="America/New_York">Eastern (ET)</SelectItem>
                      <SelectItem value="America/Chicago">Central (CT)</SelectItem>
                      <SelectItem value="America/Denver">Mountain (MT)</SelectItem>
                      <SelectItem value="America/Los_Angeles">Pacific (PT)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Date Format</Label>
                  <Select value={settings.dateFormat} onValueChange={(v) => setSettings({ ...settings, dateFormat: v })}>
                    <SelectTrigger><SelectValue /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="MM/DD/YYYY">MM/DD/YYYY</SelectItem>
                      <SelectItem value="DD/MM/YYYY">DD/MM/YYYY</SelectItem>
                      <SelectItem value="YYYY-MM-DD">YYYY-MM-DD</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            <button onClick={saveSettings} className="flex items-center gap-2 bg-[#002F49] text-white px-4 py-2 rounded-lg hover:bg-[#003d5c] text-sm font-medium">
              <Save size={14} /> Save Preferences
            </button>
          </div>
        </TabsContent>

        {/* Security Tab */}
        <TabsContent value="security">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-[#002F49] mb-4">Change Password</h2>
            <form onSubmit={changePassword} className="space-y-4 max-w-sm">
              <div><Label>Current Password</Label><Input type="password" value={passwords.current_password} onChange={(e) => setPasswords({ ...passwords, current_password: e.target.value })} required /></div>
              <div><Label>New Password</Label><Input type="password" value={passwords.password} onChange={(e) => setPasswords({ ...passwords, password: e.target.value })} required /></div>
              <div><Label>Confirm Password</Label><Input type="password" value={passwords.confirm_password} onChange={(e) => setPasswords({ ...passwords, confirm_password: e.target.value })} required /></div>
              <button type="submit" className="flex items-center gap-2 bg-[#002F49] text-white px-4 py-2 rounded-lg hover:bg-[#003d5c] text-sm font-medium">
                <Shield size={14} /> Update Password
              </button>
            </form>
          </div>
        </TabsContent>

        {/* Billing Tab */}
        <TabsContent value="billing">
          <div className="bg-white rounded-xl border border-gray-200 p-6">
            <h2 className="text-lg font-semibold text-[#002F49] mb-4">Subscription & Billing</h2>
            <div className="bg-gradient-to-r from-[#002F49] to-[#004d7a] rounded-xl p-6 text-white mb-6">
              <p className="text-sm opacity-80 mb-1">Current Plan</p>
              <h3 className="text-2xl font-bold mb-1">Basic Plan</h3>
              <p className="text-lg font-semibold text-[#FECA39]">$19/month</p>
            </div>
            <div className="space-y-3">
              <button
                onClick={openBilling}
                className="w-full flex items-center justify-center gap-2 bg-[#002F49] text-white px-4 py-3 rounded-lg hover:bg-[#003d5c] text-sm font-medium"
              >
                <CreditCard size={16} /> Manage Subscription
              </button>
              <p className="text-xs text-gray-400 text-center">
                Manage your payment method, view invoices, or cancel your subscription
              </p>
            </div>
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
