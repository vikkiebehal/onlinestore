"use client";

import { useState } from "react";
import Button from "./Button";

interface NewsletterProps {
  variant?: "default" | "footer";
}

export default function Newsletter({ variant = "default" }: NewsletterProps) {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubscribed(true);
      setEmail("");
      // TODO: Connect to email marketing API (e.g., Mailchimp, ConvertKit)
    }
  };

  if (subscribed) {
    return (
      <p className="text-sm text-success">
        Thanks for subscribing!
      </p>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex gap-2">
      <input
        type="email"
        placeholder="Enter your email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        required
        aria-label="Email for newsletter"
        className={
          variant === "footer"
            ? "flex-1 rounded-lg bg-white/10 border border-white/20 px-3 py-2 text-sm text-white placeholder:text-white/40 focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors min-w-0"
            : "flex-1 rounded-lg border border-border px-4 py-2.5 text-sm text-foreground placeholder:text-muted focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 transition-colors min-w-0"
        }
      />
      <Button
        type="submit"
        variant={variant === "footer" ? "secondary" : "primary"}
        size="sm"
      >
        Subscribe
      </Button>
    </form>
  );
}
