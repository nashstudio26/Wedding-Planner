"use client";

import { useState } from "react";
import { Plus, Wallet, TrendingUp, TrendingDown, Edit2, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";

// Mock data
const initialBudgetItems = [
  { id: 1, category: "Venue", estimated: 15000000, actual: 14500000 },
  { id: 2, category: "Catering", estimated: 10000000, actual: 9800000 },
  { id: 3, category: "Photography", estimated: 5000000, actual: 5200000 },
  { id: 4, category: "Decorations", estimated: 3000000, actual: 2500000 },
  { id: 5, category: "Attire", estimated: 4000000, actual: 4200000 },
  { id: 6, category: "Music & Entertainment", estimated: 2000000, actual: 0 },
  { id: 7, category: "Flowers", estimated: 2500000, actual: 2000000 },
  { id: 8, category: "Invitations", estimated: 1000000, actual: 800000 },
];

export default function BudgetPage() {
  const [budgetItems, setBudgetItems] = useState(initialBudgetItems);
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false);
  const [newCategory, setNewCategory] = useState("");
  const [newEstimated, setNewEstimated] = useState("");

  const totalEstimated = budgetItems.reduce((sum, item) => sum + item.estimated, 0);
  const totalActual = budgetItems.reduce((sum, item) => sum + item.actual, 0);
  const remaining = totalEstimated - totalActual;
  const progress = (totalActual / totalEstimated) * 100;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      minimumFractionDigits: 0,
    }).format(amount);
  };

  const addBudgetItem = () => {
    if (!newCategory.trim() || !newEstimated) return;
    const newItem = {
      id: Date.now(),
      category: newCategory,
      estimated: parseInt(newEstimated),
      actual: 0,
    };
    setBudgetItems([...budgetItems, newItem]);
    setNewCategory("");
    setNewEstimated("");
    setIsAddDialogOpen(false);
  };

  const deleteItem = (id: number) => {
    setBudgetItems(budgetItems.filter((item) => item.id !== id));
  };

  return (
    <div className="px-6 py-6 space-y-6">
      {/* Budget Overview Card */}
      <div className="bg-gradient-to-br from-primary to-primary/80 p-6 rounded-3xl shadow-xl text-primary-foreground">
        <div className="flex items-center justify-between mb-6">
          <div>
            <p className="text-xs text-primary-foreground/60 uppercase tracking-widest mb-1">Total Budget</p>
            <h2 className="text-3xl font-serif font-bold">{formatCurrency(totalEstimated)}</h2>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center">
            <Wallet size={28} className="text-accent" />
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4 mb-4">
          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl">
            <div className="flex items-center gap-2 text-sm mb-1">
              <TrendingDown size={16} className="text-red-300" />
              <span className="text-primary-foreground/70">Spent</span>
            </div>
            <p className="font-bold text-lg">{formatCurrency(totalActual)}</p>
          </div>
          <div className="bg-white/10 backdrop-blur-md p-4 rounded-2xl">
            <div className="flex items-center gap-2 text-sm mb-1">
              <TrendingUp size={16} className="text-accent" />
              <span className="text-primary-foreground/70">Remaining</span>
            </div>
            <p className="font-bold text-lg">{formatCurrency(remaining)}</p>
          </div>
        </div>

        <div>
          <div className="flex justify-between text-sm mb-2">
            <span className="text-primary-foreground/70">Budget Used</span>
            <span className="font-bold">{Math.round(progress)}%</span>
          </div>
          <Progress 
            value={progress} 
            className="h-3 bg-white/20 [&>div]:bg-accent" 
          />
        </div>
      </div>

      {/* Add Budget Item */}
      <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
        <DialogTrigger asChild>
          <Button className="w-full h-14 rounded-2xl gap-2">
            <Plus size={20} />
            Add Budget Category
          </Button>
        </DialogTrigger>
        <DialogContent className="rounded-3xl">
          <DialogHeader>
            <DialogTitle className="font-serif">Add Budget Category</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <div className="space-y-2">
              <Label>Category Name</Label>
              <Input
                placeholder="e.g., Transportation"
                value={newCategory}
                onChange={(e) => setNewCategory(e.target.value)}
                className="h-12 rounded-xl"
              />
            </div>
            <div className="space-y-2">
              <Label>Estimated Budget (IDR)</Label>
              <Input
                type="number"
                placeholder="1000000"
                value={newEstimated}
                onChange={(e) => setNewEstimated(e.target.value)}
                className="h-12 rounded-xl"
              />
            </div>
            <Button onClick={addBudgetItem} className="w-full h-12 rounded-xl">
              Add Category
            </Button>
          </div>
        </DialogContent>
      </Dialog>

      {/* Budget Items List */}
      <div className="space-y-3">
        <h3 className="font-bold text-foreground">Budget Breakdown</h3>
        {budgetItems.map((item) => {
          const itemProgress = item.estimated > 0 ? (item.actual / item.estimated) * 100 : 0;
          const isOverBudget = item.actual > item.estimated;
          
          return (
            <div
              key={item.id}
              className="bg-card p-5 rounded-3xl border border-border shadow-sm"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h4 className="font-bold text-foreground">{item.category}</h4>
                  <p className="text-xs text-muted-foreground mt-1">
                    {formatCurrency(item.actual)} of {formatCurrency(item.estimated)}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <span className={`text-sm font-bold ${isOverBudget ? "text-destructive" : "text-primary"}`}>
                    {Math.round(itemProgress)}%
                  </span>
                  <button
                    onClick={() => deleteItem(item.id)}
                    className="text-muted-foreground hover:text-destructive transition-colors p-1"
                  >
                    <Trash2 size={16} />
                  </button>
                </div>
              </div>
              <Progress 
                value={Math.min(itemProgress, 100)} 
                className={`h-2 ${isOverBudget ? "[&>div]:bg-destructive" : ""}`}
              />
            </div>
          );
        })}
      </div>
    </div>
  );
}
