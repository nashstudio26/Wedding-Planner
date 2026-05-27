"use client";

import { useState } from "react";
import { Plus, Users, UserCheck, UserX, Mail, Phone, Search, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

// Mock data
const initialGuests = [
  { id: 1, name: "John Smith", email: "john@example.com", phone: "+62 812 3456 7890", status: "Confirmed", side: "Bride" },
  { id: 2, name: "Emily Johnson", email: "emily@example.com", phone: "+62 813 4567 8901", status: "Confirmed", side: "Groom" },
  { id: 3, name: "Michael Brown", email: "michael@example.com", phone: "+62 814 5678 9012", status: "Pending", side: "Bride" },
  { id: 4, name: "Sarah Davis", email: "sarah@example.com", phone: "+62 815 6789 0123", status: "Confirmed", side: "Groom" },
  { id: 5, name: "David Wilson", email: "david@example.com", phone: "+62 816 7890 1234", status: "Declined", side: "Bride" },
  { id: 6, name: "Jennifer Taylor", email: "jennifer@example.com", phone: "+62 817 8901 2345", status: "Pending", side: "Groom" },
  { id: 7, name: "Robert Anderson", email: "robert@example.com", phone: "+62 818 9012 3456", status: "Confirmed", side: "Bride" },
  { id: 8, name: "Lisa Thomas", email: "lisa@example.com", phone: "+62 819 0123 4567", status: "Confirmed", side: "Groom" },
];

const statusFilters = ["All", "Confirmed", "Pending", "Declined"];

export default function GuestsPage() {
  const [guests, setGuests] = useState(initialGuests);
  const [searchQuery, setSearchQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newGuest, setNewGuest] = useState({
    name: "",
    email: "",
    phone: "",
    side: "Bride",
  });

  const confirmedCount = guests.filter((g) => g.status === "Confirmed").length;
  const pendingCount = guests.filter((g) => g.status === "Pending").length;
  const declinedCount = guests.filter((g) => g.status === "Declined").length;

  const filteredGuests = guests.filter((guest) => {
    const matchesSearch = guest.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      guest.email.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesStatus = statusFilter === "All" || guest.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const addGuest = () => {
    if (!newGuest.name.trim()) return;
    const guestObj = {
      id: Date.now(),
      ...newGuest,
      status: "Pending",
    };
    setGuests([...guests, guestObj]);
    setNewGuest({ name: "", email: "", phone: "", side: "Bride" });
    setIsAddDialogOpen(false);
  };

  const updateStatus = (id: number, status: string) => {
    setGuests(guests.map((g) => g.id === id ? { ...g, status } : g));
  };

  const deleteGuest = (id: number) => {
    setGuests(guests.filter((g) => g.id !== id));
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Confirmed": return "bg-primary/10 text-primary";
      case "Pending": return "bg-accent/10 text-accent";
      case "Declined": return "bg-destructive/10 text-destructive";
      default: return "bg-muted text-muted-foreground";
    }
  };

  return (
    <div className="px-6 py-6 space-y-6">
      {/* Stats Card */}
      <div className="bg-card p-6 rounded-3xl shadow-sm border border-border">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h2 className="text-xl font-serif font-bold text-foreground">Guest List</h2>
            <p className="text-sm text-muted-foreground">{guests.length} guests total</p>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center text-accent">
            <Users size={28} />
          </div>
        </div>

        <div className="grid grid-cols-3 gap-3 mb-4">
          <div className="bg-primary/10 p-3 rounded-2xl text-center">
            <UserCheck size={18} className="mx-auto text-primary mb-1" />
            <p className="text-lg font-bold text-foreground">{confirmedCount}</p>
            <p className="text-[10px] text-muted-foreground uppercase">Confirmed</p>
          </div>
          <div className="bg-accent/10 p-3 rounded-2xl text-center">
            <Users size={18} className="mx-auto text-accent mb-1" />
            <p className="text-lg font-bold text-foreground">{pendingCount}</p>
            <p className="text-[10px] text-muted-foreground uppercase">Pending</p>
          </div>
          <div className="bg-destructive/10 p-3 rounded-2xl text-center">
            <UserX size={18} className="mx-auto text-destructive mb-1" />
            <p className="text-lg font-bold text-foreground">{declinedCount}</p>
            <p className="text-[10px] text-muted-foreground uppercase">Declined</p>
          </div>
        </div>

        <Progress value={(confirmedCount / guests.length) * 100} className="h-2" />
        <p className="text-xs text-muted-foreground mt-2 text-center">
          {Math.round((confirmedCount / guests.length) * 100)}% confirmed
        </p>
      </div>

      {/* Search and Add */}
      <div className="flex gap-2">
        <div className="relative flex-1">
          <Search size={18} className="absolute left-4 top-1/2 -translate-y-1/2 text-muted-foreground" />
          <Input
            placeholder="Search guests..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="h-14 rounded-2xl pl-11 border-border"
          />
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button size="lg" className="h-14 w-14 rounded-2xl">
              <Plus size={24} />
            </Button>
          </DialogTrigger>
          <DialogContent className="rounded-3xl">
            <DialogHeader>
              <DialogTitle className="font-serif">Add Guest</DialogTitle>
            </DialogHeader>
            <div className="space-y-4 pt-4">
              <div className="space-y-2">
                <Label>Name</Label>
                <Input
                  placeholder="Guest name"
                  value={newGuest.name}
                  onChange={(e) => setNewGuest({ ...newGuest, name: e.target.value })}
                  className="h-12 rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label>Email</Label>
                <Input
                  type="email"
                  placeholder="email@example.com"
                  value={newGuest.email}
                  onChange={(e) => setNewGuest({ ...newGuest, email: e.target.value })}
                  className="h-12 rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label>Phone</Label>
                <Input
                  placeholder="+62 xxx xxxx xxxx"
                  value={newGuest.phone}
                  onChange={(e) => setNewGuest({ ...newGuest, phone: e.target.value })}
                  className="h-12 rounded-xl"
                />
              </div>
              <div className="space-y-2">
                <Label>Side</Label>
                <Select value={newGuest.side} onValueChange={(value) => setNewGuest({ ...newGuest, side: value })}>
                  <SelectTrigger className="h-12 rounded-xl">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="Bride">Bride&apos;s Side</SelectItem>
                    <SelectItem value="Groom">Groom&apos;s Side</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <Button onClick={addGuest} className="w-full h-12 rounded-xl">
                Add Guest
              </Button>
            </div>
          </DialogContent>
        </Dialog>
      </div>

      {/* Status Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {statusFilters.map((status) => (
          <button
            key={status}
            onClick={() => setStatusFilter(status)}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
              statusFilter === status
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            )}
          >
            {status}
          </button>
        ))}
      </div>

      {/* Guest List */}
      <div className="space-y-3">
        {filteredGuests.map((guest) => (
          <div
            key={guest.id}
            className="bg-card p-4 rounded-3xl border border-border shadow-sm"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center">
                  <span className="font-bold text-foreground">
                    {guest.name.split(" ").map((n) => n[0]).join("").slice(0, 2)}
                  </span>
                </div>
                <div>
                  <h4 className="font-bold text-foreground">{guest.name}</h4>
                  <p className="text-xs text-muted-foreground">{guest.side}&apos;s Side</p>
                </div>
              </div>
              <button
                onClick={() => deleteGuest(guest.id)}
                className="text-muted-foreground hover:text-destructive transition-colors p-1"
              >
                <Trash2 size={16} />
              </button>
            </div>
            
            <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
              <div className="flex items-center gap-1">
                <Mail size={12} />
                <span className="truncate max-w-[120px]">{guest.email}</span>
              </div>
              <div className="flex items-center gap-1">
                <Phone size={12} />
                <span>{guest.phone}</span>
              </div>
            </div>

            <Select value={guest.status} onValueChange={(value) => updateStatus(guest.id, value)}>
              <SelectTrigger className={cn("h-9 rounded-xl text-xs w-32", getStatusColor(guest.status))}>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Confirmed">Confirmed</SelectItem>
                <SelectItem value="Pending">Pending</SelectItem>
                <SelectItem value="Declined">Declined</SelectItem>
              </SelectContent>
            </Select>
          </div>
        ))}
      </div>

      {filteredGuests.length === 0 && (
        <div className="text-center py-12">
          <Users size={48} className="mx-auto text-muted-foreground/30 mb-4" />
          <p className="text-muted-foreground">No guests found</p>
        </div>
      )}
    </div>
  );
}
