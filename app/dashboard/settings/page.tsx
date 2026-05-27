"use client";

import { useState } from "react";
import Link from "next/link";
import { 
  User, Heart, Calendar, Bell, Moon, Sun, LogOut, ChevronRight,
  Mail, Phone, MapPin, Shield, HelpCircle, MessageSquare, Trash2
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Separator } from "@/components/ui/separator";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

// Mock data
const userData = {
  name: "Sarah Anderson",
  email: "sarah@example.com",
  phone: "+62 812 3456 7890",
  partner1: "Sarah",
  partner2: "Michael",
  weddingDate: "2025-06-15",
  venue: "Grand Ballroom, Jakarta",
};

export default function SettingsPage() {
  const [notifications, setNotifications] = useState(true);
  const [darkMode, setDarkMode] = useState(false);
  const [emailReminders, setEmailReminders] = useState(true);

  const settingsSections = [
    {
      title: "Account",
      items: [
        { icon: User, label: "Edit Profile", href: "#" },
        { icon: Mail, label: "Email Settings", href: "#" },
        { icon: Shield, label: "Privacy & Security", href: "#" },
      ],
    },
    {
      title: "Wedding Details",
      items: [
        { icon: Heart, label: "Partner Names", href: "#" },
        { icon: Calendar, label: "Wedding Date", href: "#" },
        { icon: MapPin, label: "Venue Details", href: "#" },
      ],
    },
    {
      title: "Support",
      items: [
        { icon: HelpCircle, label: "Help Center", href: "#" },
        { icon: MessageSquare, label: "Send Feedback", href: "https://nash-studio-feedback-8rgr.arcada.app/" },
      ],
    },
  ];

  return (
    <div className="px-6 py-6 space-y-6">
      {/* Profile Card */}
      <div className="bg-card p-6 rounded-3xl shadow-sm border border-border">
        <div className="flex items-center gap-4 mb-6">
          <div className="w-20 h-20 rounded-full bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center">
            <span className="text-2xl font-serif font-bold text-primary-foreground">
              {userData.name.split(" ").map((n) => n[0]).join("")}
            </span>
          </div>
          <div>
            <h2 className="text-xl font-bold text-foreground">{userData.name}</h2>
            <p className="text-sm text-muted-foreground">{userData.email}</p>
            <div className="flex items-center gap-1 mt-1">
              <Heart size={12} className="text-accent" fill="currentColor" />
              <span className="text-xs text-accent font-medium">
                {userData.partner1} & {userData.partner2}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-3">
          <div className="bg-secondary/50 p-4 rounded-2xl">
            <Calendar size={18} className="text-accent mb-2" />
            <p className="text-xs text-muted-foreground">Wedding Date</p>
            <p className="text-sm font-bold text-foreground">
              {new Date(userData.weddingDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })}
            </p>
          </div>
          <div className="bg-secondary/50 p-4 rounded-2xl">
            <MapPin size={18} className="text-accent mb-2" />
            <p className="text-xs text-muted-foreground">Venue</p>
            <p className="text-sm font-bold text-foreground truncate">{userData.venue}</p>
          </div>
        </div>
      </div>

      {/* Quick Settings */}
      <div className="bg-card p-5 rounded-3xl shadow-sm border border-border space-y-4">
        <h3 className="font-bold text-foreground">Quick Settings</h3>
        
        <div className="flex items-center justify-between py-2">
          <div className="flex items-center gap-3">
            <Bell size={20} className="text-muted-foreground" />
            <div>
              <p className="text-sm font-medium text-foreground">Push Notifications</p>
              <p className="text-xs text-muted-foreground">Receive task reminders</p>
            </div>
          </div>
          <Switch checked={notifications} onCheckedChange={setNotifications} />
        </div>

        <Separator />

        <div className="flex items-center justify-between py-2">
          <div className="flex items-center gap-3">
            <Mail size={20} className="text-muted-foreground" />
            <div>
              <p className="text-sm font-medium text-foreground">Email Reminders</p>
              <p className="text-xs text-muted-foreground">Weekly planning updates</p>
            </div>
          </div>
          <Switch checked={emailReminders} onCheckedChange={setEmailReminders} />
        </div>

        <Separator />

        <div className="flex items-center justify-between py-2">
          <div className="flex items-center gap-3">
            {darkMode ? <Moon size={20} className="text-muted-foreground" /> : <Sun size={20} className="text-muted-foreground" />}
            <div>
              <p className="text-sm font-medium text-foreground">Dark Mode</p>
              <p className="text-xs text-muted-foreground">Switch theme appearance</p>
            </div>
          </div>
          <Switch checked={darkMode} onCheckedChange={setDarkMode} />
        </div>
      </div>

      {/* Settings Sections */}
      {settingsSections.map((section) => (
        <div key={section.title} className="bg-card rounded-3xl shadow-sm border border-border overflow-hidden">
          <h3 className="font-bold text-foreground px-5 pt-5 pb-3">{section.title}</h3>
          <div>
            {section.items.map((item, index) => (
              <Link
                key={item.label}
                href={item.href}
                target={item.href.startsWith("http") ? "_blank" : undefined}
                className="flex items-center justify-between px-5 py-4 hover:bg-muted/50 transition-colors"
              >
                <div className="flex items-center gap-3">
                  <item.icon size={20} className="text-muted-foreground" />
                  <span className="text-sm font-medium text-foreground">{item.label}</span>
                </div>
                <ChevronRight size={18} className="text-muted-foreground" />
              </Link>
            ))}
          </div>
        </div>
      ))}

      {/* Danger Zone */}
      <div className="bg-card rounded-3xl shadow-sm border border-destructive/20 overflow-hidden">
        <h3 className="font-bold text-destructive px-5 pt-5 pb-3">Danger Zone</h3>
        
        <AlertDialog>
          <AlertDialogTrigger asChild>
            <button className="flex items-center justify-between px-5 py-4 w-full hover:bg-destructive/5 transition-colors">
              <div className="flex items-center gap-3">
                <LogOut size={20} className="text-destructive" />
                <span className="text-sm font-medium text-destructive">Sign Out</span>
              </div>
            </button>
          </AlertDialogTrigger>
          <AlertDialogContent className="rounded-3xl">
            <AlertDialogHeader>
              <AlertDialogTitle>Sign out?</AlertDialogTitle>
              <AlertDialogDescription>
                Are you sure you want to sign out of your account?
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="rounded-xl">Cancel</AlertDialogCancel>
              <AlertDialogAction className="rounded-xl bg-destructive hover:bg-destructive/90">
                Sign Out
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>

        <AlertDialog>
          <AlertDialogTrigger asChild>
            <button className="flex items-center justify-between px-5 py-4 w-full hover:bg-destructive/5 transition-colors">
              <div className="flex items-center gap-3">
                <Trash2 size={20} className="text-destructive" />
                <span className="text-sm font-medium text-destructive">Delete Account</span>
              </div>
            </button>
          </AlertDialogTrigger>
          <AlertDialogContent className="rounded-3xl">
            <AlertDialogHeader>
              <AlertDialogTitle>Delete Account?</AlertDialogTitle>
              <AlertDialogDescription>
                This action cannot be undone. All your wedding planning data will be permanently deleted.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="rounded-xl">Cancel</AlertDialogCancel>
              <AlertDialogAction className="rounded-xl bg-destructive hover:bg-destructive/90">
                Delete Account
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      {/* Footer */}
      <div className="text-center py-6">
        <p className="text-xs text-muted-foreground">
          Version 1.0.0
        </p>
        <p className="text-xs text-muted-foreground mt-1">
          Made with <Heart size={10} className="inline text-accent" fill="currentColor" /> by Nash Studio
        </p>
      </div>
    </div>
  );
}
