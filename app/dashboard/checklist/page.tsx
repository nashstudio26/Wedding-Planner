"use client";

import { useState } from "react";
import { Plus, CheckCircle2, Circle, Filter, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Progress } from "@/components/ui/progress";
import { cn } from "@/lib/utils";

// Mock data
const initialTasks = [
  { id: 1, title: "Book wedding venue", category: "Venue", completed: true, dueDate: "2024-11-01" },
  { id: 2, title: "Choose wedding dress", category: "Attire", completed: true, dueDate: "2024-11-15" },
  { id: 3, title: "Book photographer", category: "Vendor", completed: true, dueDate: "2024-12-01" },
  { id: 4, title: "Send save-the-dates", category: "Invitations", completed: false, dueDate: "2024-12-15" },
  { id: 5, title: "Book catering service", category: "Vendor", completed: false, dueDate: "2025-01-01" },
  { id: 6, title: "Select wedding cake", category: "Food", completed: false, dueDate: "2025-01-15" },
  { id: 7, title: "Book florist", category: "Vendor", completed: false, dueDate: "2025-02-01" },
  { id: 8, title: "Plan honeymoon", category: "Travel", completed: false, dueDate: "2025-02-15" },
];

const categories = ["All", "Venue", "Attire", "Vendor", "Invitations", "Food", "Travel"];

export default function ChecklistPage() {
  const [tasks, setTasks] = useState(initialTasks);
  const [newTask, setNewTask] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");

  const completedCount = tasks.filter((t) => t.completed).length;
  const progress = (completedCount / tasks.length) * 100;

  const filteredTasks = selectedCategory === "All" 
    ? tasks 
    : tasks.filter((t) => t.category === selectedCategory);

  const toggleTask = (id: number) => {
    setTasks(tasks.map((t) => 
      t.id === id ? { ...t, completed: !t.completed } : t
    ));
  };

  const addTask = () => {
    if (!newTask.trim()) return;
    const newTaskObj = {
      id: Date.now(),
      title: newTask,
      category: "Other",
      completed: false,
      dueDate: new Date().toISOString().split("T")[0],
    };
    setTasks([...tasks, newTaskObj]);
    setNewTask("");
  };

  const deleteTask = (id: number) => {
    setTasks(tasks.filter((t) => t.id !== id));
  };

  return (
    <div className="px-6 py-6 space-y-6">
      {/* Header Stats */}
      <div className="bg-card p-6 rounded-3xl shadow-sm border border-border">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-serif font-bold text-foreground">Wedding Checklist</h2>
            <p className="text-sm text-muted-foreground">Track your planning progress</p>
          </div>
          <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
            <CheckCircle2 size={28} />
          </div>
        </div>
        
        <div className="flex items-baseline gap-2 mb-3">
          <span className="text-3xl font-bold text-foreground">{completedCount}</span>
          <span className="text-muted-foreground">of {tasks.length} tasks completed</span>
        </div>
        
        <Progress value={progress} className="h-2" />
      </div>

      {/* Add Task */}
      <div className="flex gap-2">
        <Input
          placeholder="Add a new task..."
          value={newTask}
          onChange={(e) => setNewTask(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addTask()}
          className="h-14 rounded-2xl px-5 border-border flex-1"
        />
        <Button onClick={addTask} size="lg" className="h-14 w-14 rounded-2xl">
          <Plus size={24} />
        </Button>
      </div>

      {/* Category Filter */}
      <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => setSelectedCategory(category)}
            className={cn(
              "px-4 py-2 rounded-full text-sm font-medium whitespace-nowrap transition-colors",
              selectedCategory === category
                ? "bg-primary text-primary-foreground"
                : "bg-muted text-muted-foreground hover:bg-muted/80"
            )}
          >
            {category}
          </button>
        ))}
      </div>

      {/* Task List */}
      <div className="space-y-3">
        {filteredTasks.map((task) => (
          <div
            key={task.id}
            className={cn(
              "bg-card p-4 rounded-3xl border border-border shadow-sm flex items-center gap-4 transition-all",
              task.completed && "opacity-60"
            )}
          >
            <button
              onClick={() => toggleTask(task.id)}
              className={cn(
                "w-7 h-7 rounded-full border-2 flex items-center justify-center transition-colors shrink-0",
                task.completed
                  ? "bg-primary border-primary text-primary-foreground"
                  : "border-muted-foreground/30 hover:border-accent"
              )}
            >
              {task.completed && <CheckCircle2 size={16} />}
            </button>
            
            <div className="flex-1 min-w-0">
              <h4 className={cn(
                "font-medium text-foreground truncate",
                task.completed && "line-through text-muted-foreground"
              )}>
                {task.title}
              </h4>
              <div className="flex items-center gap-2 mt-1">
                <span className="text-xs text-accent font-medium">{task.category}</span>
                <span className="text-xs text-muted-foreground">• Due {new Date(task.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
              </div>
            </div>
            
            <button
              onClick={() => deleteTask(task.id)}
              className="text-muted-foreground hover:text-destructive transition-colors p-2"
            >
              <Trash2 size={18} />
            </button>
          </div>
        ))}
      </div>

      {filteredTasks.length === 0 && (
        <div className="text-center py-12">
          <CheckCircle2 size={48} className="mx-auto text-muted-foreground/30 mb-4" />
          <p className="text-muted-foreground">No tasks in this category</p>
        </div>
      )}
    </div>
  );
}
