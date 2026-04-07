import { useState } from "react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search, Star } from "lucide-react";

const feedbacks = [
  { id: 1, name: "Rahul Sharma", rating: 5, comment: "Excellent service! Very professional and timely.", date: "2026-04-05" },
  { id: 2, name: "Priya Patel", rating: 4, comment: "Good experience overall. Would recommend.", date: "2026-04-04" },
  { id: 3, name: "Amit Kumar", rating: 3, comment: "Average experience. Room for improvement in communication.", date: "2026-04-03" },
  { id: 4, name: "Sneha Gupta", rating: 5, comment: "Absolutely wonderful! Best in the city.", date: "2026-04-02" },
  { id: 5, name: "Vikram Singh", rating: 2, comment: "Long waiting time. Needs better scheduling.", date: "2026-04-01" },
  { id: 6, name: "Neha Verma", rating: 4, comment: "Very helpful staff and clean environment.", date: "2026-03-30" },
  { id: 7, name: "Rohan Joshi", rating: 5, comment: "Outstanding quality of service. Will visit again!", date: "2026-03-28" },
  { id: 8, name: "Kavita Devi", rating: 4, comment: "Good value for money. Satisfied with the results.", date: "2026-03-25" },
];

function Stars({ count }: { count: number }) {
  return (
    <div className="flex gap-0.5">
      {Array.from({ length: 5 }).map((_, i) => (
        <Star key={i} className={`h-4 w-4 ${i < count ? "fill-yellow-400 text-yellow-400" : "text-border"}`} />
      ))}
    </div>
  );
}

export default function Feedback() {
  const [search, setSearch] = useState("");

  const filtered = feedbacks.filter(
    (f) =>
      f.name.toLowerCase().includes(search.toLowerCase()) ||
      f.comment.toLowerCase().includes(search.toLowerCase())
  );

  const avgRating = (feedbacks.reduce((s, f) => s + f.rating, 0) / feedbacks.length).toFixed(1);

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-foreground">Feedback</h1>
        <p className="text-muted-foreground mt-1">{feedbacks.length} reviews · Average {avgRating}★</p>
      </div>

      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search feedback..." value={search} onChange={(e) => setSearch(e.target.value)} className="pl-10" />
      </div>

      <div className="space-y-2">
        {filtered.map((f) => (
          <div key={f.id} className="bg-card border border-border rounded-xl p-5">
            <div className="flex items-start justify-between">
              <div>
                <p className="font-semibold text-foreground">{f.name}</p>
                <Stars count={f.rating} />
              </div>
              <span className="text-xs text-muted-foreground">{f.date}</span>
            </div>
            <p className="text-sm text-muted-foreground mt-3">{f.comment}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
