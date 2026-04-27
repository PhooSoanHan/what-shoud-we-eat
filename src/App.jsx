import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

const starterIdeas = ["Sushi", "Korean BBQ", "Hotpot", "Chicken rice"];

const winPhrases = [
  "No more debating. Destiny has spoken.",
  "The council has decided. Please proceed hungry.",
  "Tonight's winner enters the chat.",
  "Arguments are closed. Order begins now.",
  "This was chosen by advanced random technology.",
  "The stomach votes unanimously for this.",
  "Fate spun the wheel and landed here.",
  "Congratulations. Decision paralysis has been defeated."
];

export default function EatChooserApp() {
  const [input, setInput] = useState("");
  const [restaurants, setRestaurants] = useState(starterIdeas);
  const [chosen, setChosen] = useState(null);
  const [phrase, setPhrase] = useState("Add restaurants, tap the button, and let the tiny chaos machine decide.");
  const [isPicking, setIsPicking] = useState(false);

  const canPick = restaurants.length >= 2;

  const addRestaurant = () => {
    const name = input.trim();
    if (!name) return;
    if (restaurants.some((item) => item.toLowerCase() === name.toLowerCase())) {
      setInput("");
      return;
    }
    setRestaurants((prev) => [...prev, name]);
    setInput("");
    setChosen(null);
    setPhrase("Add restaurants, tap the button, and let the tiny chaos machine decide.");
  };

  const removeRestaurant = (name) => {
    setRestaurants((prev) => prev.filter((item) => item !== name));
    if (chosen === name) setChosen(null);
  };

  const pickRestaurant = () => {
    if (!canPick || isPicking) return;
    setIsPicking(true);
    setChosen(null);

    let spins = 0;
    const spin = setInterval(() => {
      const random = restaurants[Math.floor(Math.random() * restaurants.length)];
      setChosen(random);
      spins += 1;

      if (spins > 14) {
        clearInterval(spin);
        const finalChoice = restaurants[Math.floor(Math.random() * restaurants.length)];
        setChosen(finalChoice);
        setPhrase(winPhrases[Math.floor(Math.random() * winPhrases.length)]);
        setIsPicking(false);
      }
    }, 90);
  };

  const clearAll = () => {
    setRestaurants([]);
    setChosen(null);
  };

  const subtitle = useMemo(() => {
    if (restaurants.length === 0) return "Add a few food places and let fate do the ordering.";
    if (restaurants.length === 1) return "Add at least one more option so the chooser has something to fight with.";
    return `${restaurants.length} places entered. The food gods are ready.`;
  }, [restaurants.length]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-rose-50 p-4 text-zinc-900 sm:p-8">
      <div className="mx-auto max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mb-8 text-center"
        >
          <div className="mb-3 inline-flex items-center gap-2 rounded-full bg-white/80 px-4 py-2 text-sm shadow-sm">
            <span>🍜</span>
            Dinner decision helper
          </div>
          <h1 className="text-4xl font-bold tracking-tight sm:text-5xl">What should we eat?</h1>
          <p className="mx-auto mt-3 max-w-2xl text-base text-zinc-600 sm:text-lg">{subtitle}</p>
        </motion.div>

        <div className="grid gap-5 lg:grid-cols-[1fr_0.9fr]">
          <Card className="border-0 bg-white/90 shadow-lg backdrop-blur">
            <CardContent className="p-5 sm:p-6">
              <h2 className="text-2xl font-bold">Add restaurant names</h2>
              <p className="mt-1 text-sm text-zinc-500">Type one place at a time, then press Add.</p>

              <div className="mt-5 flex gap-2">
                <input
                  value={input}
                  onChange={(event) => setInput(event.target.value)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") addRestaurant();
                  }}
                  placeholder="e.g. Genki Sushi"
                  className="min-w-0 flex-1 rounded-2xl border border-zinc-200 bg-white px-4 py-3 outline-none transition focus:border-zinc-900 focus:ring-4 focus:ring-zinc-900/10"
                />
                <Button onClick={addRestaurant} className="rounded-2xl px-5">
                  Add
                </Button>
              </div>

              <div className="mt-5 flex flex-wrap gap-2">
                {restaurants.length === 0 ? (
                  <div className="w-full rounded-2xl border border-dashed border-zinc-300 p-6 text-center text-sm text-zinc-500">
                    No restaurants yet. Your stomach is waiting politely.
                  </div>
                ) : (
                  restaurants.map((name) => (
                    <button
                      key={name}
                      onClick={() => removeRestaurant(name)}
                      className="rounded-full bg-zinc-100 px-4 py-2 text-sm font-medium text-zinc-700 transition hover:bg-zinc-900 hover:text-white"
                      title="Click to remove"
                    >
                      {name} ×
                    </button>
                  ))
                )}
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <Button onClick={pickRestaurant} disabled={!canPick || isPicking} className="rounded-2xl px-6 py-6 text-base">
                  {isPicking ? "Choosing..." : "Pick for us 🎲"}
                </Button>
                <Button onClick={clearAll} variant="outline" className="rounded-2xl px-5 py-6">
                  Clear all
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-0 bg-zinc-900 text-white shadow-lg">
            <CardContent className="flex min-h-[360px] flex-col items-center justify-center p-6 text-center">
              <motion.div
                key={chosen || "empty"}
                initial={{ scale: 0.92, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.25 }}
                className="w-full"
              >
                <div className="text-6xl">{chosen ? "🎉" : "🍽️"}</div>
                <p className="mt-5 text-sm font-medium uppercase tracking-[0.2em] text-zinc-400">
                  {chosen ? "Tonight's pick" : "Waiting for options"}
                </p>
                <h2 className="mt-3 break-words text-4xl font-black tracking-tight sm:text-5xl">
                  {chosen || "Feed me choices"}
                </h2>
                <p className="mx-auto mt-4 max-w-sm text-zinc-300">
                  {chosen ? phrase : phrase}
                </p>
              </motion.div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
