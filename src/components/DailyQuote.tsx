"use client";

import { useEffect, useState } from "react";

const quotes = [
  "You don't have to control your thoughts. You just have to stop letting them control you.",
  "What mental health needs is more sunlight, more candor, and more unashamed conversation.",
  "Out of suffering have emerged the strongest souls; the most massive characters are seared with scars.",
  "There is a crack in everything, that's how the light gets in.",
  "Your present circumstances don't determine where you can go; they merely determine where you start.",
  "Healing takes time, and asking for help is a courageous step.",
  "You, yourself, as much as anybody in the entire universe, deserve your love and affection.",
  "Sometimes the people around you won't understand your journey. They don't need to, it's not for them.",
  "Promise me you'll always remember: You're braver than you believe, and stronger than you seem, and smarter than you think.",
  "Tough times never last, but tough people do.",
  "Happiness can be found even in the darkest of times, if one only remembers to turn on the light.",
  "Just because no one else can heal or do your inner work for you, doesn't mean you can, should, or need to do it alone.",
  "Self-care is how you take your power back.",
  "It’s okay not to be okay as long as you are not giving up.",
  "One small crack does not mean that you are broken, it means that you were put to the test and you didn't fall apart.",
  "The best way out is always through.",
  "You are not your illness. You have an individual story to tell.",
  "Every day begins with an act of courage and hope: getting out of bed.",
  "Mental health problems don’t define who you are. They are something you experience.",
  "It is during our darkest moments that we must focus to see the light."
];

export default function DailyQuote() {
  const [quote, setQuote] = useState("");

  useEffect(() => {
    // Determine the day of the year (0-365)
    const now = new Date();
    const start = new Date(now.getFullYear(), 0, 0);
    const diff = (now.getTime() - start.getTime()) + ((start.getTimezoneOffset() - now.getTimezoneOffset()) * 60 * 1000);
    const oneDay = 1000 * 60 * 60 * 24;
    const day = Math.floor(diff / oneDay);
    
    // Use the day to pick a consistent quote for the day
    const index = day % quotes.length;
    setQuote(quotes[index]);
  }, []);

  if (!quote) return null;

  return (
    <div className="bg-primary-container/20 border border-primary/20 p-6 rounded-3xl shadow-sm my-6 flex gap-4 items-center animate-in fade-in duration-700">
      <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0">
        <span className="material-symbols-outlined text-primary text-2xl">format_quote</span>
      </div>
      <div>
        <h4 className="text-sm font-semibold text-primary uppercase tracking-wider mb-1">Thought for the Day</h4>
        <p className="text-on-surface text-lg italic text-on-surface-variant font-medium">"{quote}"</p>
      </div>
    </div>
  );
}
