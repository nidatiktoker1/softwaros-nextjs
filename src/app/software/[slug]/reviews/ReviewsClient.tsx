"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { z } from "zod";
import { useSoftware } from "@/hooks/useSoftware";
import { useSoftwareSlug } from "@/hooks/useSoftwareSlug";
import { supabase } from "@/integrations/supabase/client";
import { Seo } from "@/components/Seo";
import { subpageTitleMeta } from "@/lib/seo";
import { SoftwareTabs } from "@/components/SoftwareTabs";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "@/hooks/use-toast";

// Real reviews columns: id, software_slug, rating, review_text,
// helpful_count, created_at. The old client used software_id, text,
// author_name, team_size and use_case, none of which exist, so fetch
// returned nothing and every submit failed (Batch 6 fix).
type Review = {
  id: string;
  software_slug: string;
  rating: number;
  review_text: string;
  helpful_count: number | null;
  created_at: string;
};

const schemaForm = z.object({
  rating: z.number().min(1).max(5),
  text: z.string().trim().min(5).max(5000),
});

const Stars = ({ value, onChange }: { value: number; onChange?: (n: number) => void }) => (
  <div className="flex gap-1">
    {[1, 2, 3, 4, 5].map((n) => (
      <button
        key={n}
        type="button"
        onClick={() => onChange?.(n)}
        className={`text-2xl transition ${n <= value ? "text-primary" : "text-muted-foreground"}`}
        aria-label={`${n} stars`}
      >
        ★
      </button>
    ))}
  </div>
);

const ReviewsPage = ({ initialTool, initialReviews }: { initialTool?: any; initialReviews?: any[] }) => {
  const { slug: software } = useSoftwareSlug();
  const { data: sw } = useSoftware(software, initialTool);
  const [reviews, setReviews] = useState<Review[]>((initialReviews ?? []) as Review[]);
  const [rating, setRating] = useState(5);
  const [text, setText] = useState("");
  const [honeypot, setHoneypot] = useState("");
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!software) return;
    (async () => {
      const { data } = await supabase
        .from("reviews")
        .select("*")
        .eq("software_slug", software)
        .order("created_at", { ascending: false });
      if (data) setReviews(data as Review[]);
    })();
  }, [software]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!software) return;
    // Honeypot: bots fill the hidden field, humans never see it.
    if (honeypot) return;
    // One submit per browser session per tool.
    const sessionKey = `review-submitted-${software}`;
    if (typeof window !== "undefined" && sessionStorage.getItem(sessionKey)) {
      toast({ title: "Already submitted", description: "One review per session for this tool." });
      return;
    }
    const parsed = schemaForm.safeParse({ rating, text });
    if (!parsed.success) {
      toast({ title: "Invalid input", description: parsed.error.issues[0].message, variant: "destructive" });
      return;
    }
    setSubmitting(true);
    const { data, error } = await supabase
      .from("reviews")
      .insert({
        software_slug: software,
        rating,
        review_text: parsed.data.text,
      })
      .select()
      .single();
    setSubmitting(false);
    if (error) {
      toast({ title: "Could not submit", description: error.message, variant: "destructive" });
      return;
    }
    if (typeof window !== "undefined") sessionStorage.setItem(sessionKey, "1");
    setReviews((prev) => [data as Review, ...prev]);
    setText(""); setRating(5);
    toast({ title: "Review posted", description: "Thanks for the signal." });
  };

  const markHelpful = async (review: Review) => {
    const next = (review.helpful_count ?? 0) + 1;
    const { error } = await supabase
      .from("reviews")
      .update({ helpful_count: next })
      .eq("id", review.id);
    if (!error) {
      setReviews((prev) =>
        prev.map((r) => (r.id === review.id ? { ...r, helpful_count: next } : r))
      );
    }
  };

  const avg = reviews.length ? reviews.reduce((s, r) => s + r.rating, 0) / reviews.length : 0;

  const { title: seoTitle, description: seoDesc } = subpageTitleMeta(
    "reviews",
    sw ?? { slug: software, name: software }
  );

  const schema = sw && reviews.length > 0 ? {
    "@context": "https://schema.org",
    "@type": "Product",
    name: sw.name,
    aggregateRating: {
      "@type": "AggregateRating",
      ratingValue: avg.toFixed(1),
      reviewCount: reviews.length,
    },
  } : undefined;

  return (
    <div className="container py-8 max-w-4xl">
      <Seo title={seoTitle} description={seoDesc} schema={schema} />
      <Link href="/" className="text-xs font-mono text-muted-foreground hover:text-primary">← cd ..</Link>

      <header className="mt-2 mb-6">
        <h1 className="text-3xl font-bold flex items-center gap-3">
          <span>{sw?.logo}</span> {sw?.name} Reviews
        </h1>
        {reviews.length > 0 && (
          <p className="text-sm text-muted-foreground mt-1">
            <span className="text-primary">{avg.toFixed(1)}/5</span> from {reviews.length} reviews
          </p>
        )}
      </header>

      <SoftwareTabs />

      <form onSubmit={submit} className="terminal-border p-6 mb-8 space-y-4">
        <h2 className="font-mono text-sm text-muted-foreground">$ review --new</h2>
        <div>
          <label className="block text-xs font-mono text-muted-foreground mb-2">rating</label>
          <Stars value={rating} onChange={setRating} />
        </div>
        <input
          type="text"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
          className="hidden"
          tabIndex={-1}
          autoComplete="off"
          aria-hidden="true"
        />
        <Textarea
          placeholder="What works, what doesn't?"
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="font-mono text-sm min-h-[100px]"
          maxLength={5000}
        />
        <button
          disabled={submitting}
          className="px-4 py-2 bg-primary text-primary-foreground rounded font-mono text-sm hover:opacity-90 disabled:opacity-50"
        >
          {submitting ? "submitting..." : "submit review"}
        </button>
      </form>

      <div className="space-y-3">
        {reviews.map((r) => (
          <article key={r.id} className="terminal-border p-5">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <span className="text-primary font-mono">{"★".repeat(r.rating)}<span className="text-muted-foreground">{"★".repeat(5 - r.rating)}</span></span>
                <span className="text-sm">anonymous</span>
              </div>
              <span className="text-[10px] font-mono text-muted-foreground">{new Date(r.created_at).toISOString().slice(0, 10)}</span>
            </div>
            <p className="text-sm leading-relaxed whitespace-pre-wrap">{r.review_text}</p>
            <button
              type="button"
              onClick={() => markHelpful(r)}
              className="mt-3 text-xs font-mono text-muted-foreground hover:text-primary transition"
            >
              helpful ({r.helpful_count ?? 0})
            </button>
          </article>
        ))}
        {reviews.length === 0 && (
          <p className="text-center text-muted-foreground font-mono text-sm py-12">
            No reviews yet. Be the first to review {sw?.name ?? software}.
          </p>
        )}
      </div>
    </div>
  );
};

export default ReviewsPage;
