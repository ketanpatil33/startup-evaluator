export interface AIEvaluation {
  score: number;
  verdict: string;
  critique: string;
  badge: string;
  pros: string[];
  cons: string[];
}

const VC_VERDICTS = [
  { range: [0, 20], text: "Dead on Arrival 💀", badge: "Bin Material" },
  { range: [21, 40], text: "The Pivot Candidate 🌀", badge: "Needs a Miracle" },
  { range: [41, 60], text: "Uninspired Copycat 🐑", badge: "Standard SaaS" },
  { range: [61, 80], text: "Soft Maybe from a Seed VC 🤔", badge: "Decent Vibe" },
  { range: [81, 95], text: "Next Unicorn Candidate 🦄", badge: "VC Bait" },
  { range: [96, 100], text: "Immediate Term Sheet 💸", badge: "Future Bubble" },
];

export const evaluateStartupIdea = (
  name: string,
  tagline: string,
  description: string
): AIEvaluation => {
  const content = `${name} ${tagline} ${description}`.toLowerCase();
  
  // Base calculations: let's generate a pseudo-random score but seed it by content length
  // and keyword presence so that the same idea always gets the same score!
  let hash = 0;
  for (let i = 0; i < content.length; i++) {
    hash = content.charCodeAt(i) + ((hash << 5) - hash);
  }
  
  let score = Math.abs(hash % 101); // 0 to 100

  // Adjust score based on keywords to make it feel "smart"
  const modifiers = [
    { keys: ["ai", "gpt", "llm", "chatbot", "neural", "agent"], val: 12, label: "AI Buzzword Bonus" },
    { keys: ["blockchain", "crypto", "web3", "nft", "solana"], val: -15, label: "Web3 Hangover Penalty" },
    { keys: ["uber", "tinder", "airbnb", "for pets", "for kids"], val: -5, label: "X-for-Y Cliché Tax" },
    { keys: ["quantum", "metaverse", "vr", "ar"], val: 5, label: "Sci-Fi Hype Multiplier" },
    { keys: ["saas", "b2b", "recurring", "subscription"], val: 10, label: "SaaS Valuation Boost" },
    { keys: ["climate", "green", "eco", "sustainable"], val: 8, label: "ESG ESG ESG!" },
    { keys: ["dog", "cat", "pet", "doggy"], val: 7, label: "Dogecoin Vibe Compatibility" },
  ];

  const appliedModifiers: string[] = [];
  const activeCons: string[] = [];
  const activePros: string[] = [];

  modifiers.forEach(mod => {
    if (mod.keys.some(k => content.includes(k))) {
      score += mod.val;
      appliedModifiers.push(mod.label);
      if (mod.val > 0) {
        activePros.push(`Includes hot sector keywords: ${mod.keys[0].toUpperCase()}`);
      } else {
        activeCons.push(`Relies on outdated hype: ${mod.keys[0].toUpperCase()}`);
      }
    }
  });

  // Clamp score
  score = Math.max(0, Math.min(100, score));

  // Determine Verdict and Badge
  const matchedVerdict = VC_VERDICTS.find(
    v => score >= v.range[0] && score <= v.range[1]
  ) || VC_VERDICTS[2];

  // Critique generation
  let critique = "";
  if (score <= 20) {
    critique = `Honestly, we ran this through our models and it spat out a picture of a trash can. "${name}" sounds like a project created at 3:00 AM after a double espresso and zero market research. Save your savings, delete the codebase, and go back to a 9-to-5.`;
  } else if (score <= 40) {
    critique = `It's not completely worthless, but it's close. You're trying to solve a problem that only 3 people on Reddit have. We recommend a complete pivot, or renaming it to include 'AI Agent' and hoping a seed investor doesn't read past the deck.`;
  } else if (score <= 60) {
    critique = `Ah, yes. Another standard, comfortable business idea. It's essentially a database wrapper with a shiny React interface. It will make exactly $150 a month in subscription revenue while costing $200 in API credits. But hey, it looks great on a portfolio!`;
  } else if (score <= 80) {
    critique = `We are actually intrigued. It has the right amount of hype and practicality. If you pitch this to a VC who is slightly out of touch, you'll easily raise $500k. Just make sure to use words like "synergy" and "disruptive paradigm shift" in every sentence.`;
  } else if (score <= 95) {
    critique = `Shut up and take our fake VC money! "${name}" is hitting all the right notes. It's buzzword-compatible, targets an insanely bloated market, and sounds like it was written by an elite marketing consultant. Pitch deck is ready, let's order the Patagonia vests.`;
  } else {
    critique = `The absolute pinnacle of startup evolution. Standard economics do not apply here. We've already drafted a $50M Series A term sheet. We don't even care what the product does, the tagline "${tagline}" just gave our partners goosebumps. IPO next Thursday!`;
  }

  // Generate generic fallback pros and cons if none active
  if (activePros.length === 0) {
    activePros.push("Uses letters from the alphabet");
    activePros.push("Has a tagline that isn't empty");
  }
  if (activeCons.length === 0) {
    activeCons.push("Lacks immediate revenue generation from dogs");
    activeCons.push("Probably needs more JavaScript packages");
  }

  return {
    score,
    verdict: matchedVerdict.text,
    badge: matchedVerdict.badge,
    critique,
    pros: activePros.slice(0, 2),
    cons: activeCons.slice(0, 2),
  };
};
