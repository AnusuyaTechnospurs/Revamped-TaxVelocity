"use client";

import { useEffect } from "react";
import type { Feature, HeroStat } from "@/data/site";
import { mountHomeMotion } from "./home-motion";

interface HomeInteractionsProps {
  features?: readonly Feature[];
  heroStats?: readonly HeroStat[];
  alternateHeroStats?: readonly HeroStat[];
}

export function HomeInteractions({ features, heroStats, alternateHeroStats }: HomeInteractionsProps) {
  useEffect(() => mountHomeMotion(features ?? [], heroStats && alternateHeroStats ? [heroStats, alternateHeroStats] : []), [features, heroStats, alternateHeroStats]);
  return null;
}
