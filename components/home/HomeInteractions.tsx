"use client";

import { useEffect } from "react";
import type { HeroStat } from "@/data/site";
import type { Capability } from "@/data/reference-content";
import { mountHomeMotion } from "./home-motion";

interface HomeInteractionsProps {
  features?: readonly Capability[];
  heroStats?: readonly HeroStat[];
  alternateHeroStats?: readonly HeroStat[];
}

export function HomeInteractions({ features, heroStats, alternateHeroStats }: HomeInteractionsProps) {
  useEffect(() => mountHomeMotion(features ?? [], heroStats && alternateHeroStats ? [heroStats, alternateHeroStats] : []), [features, heroStats, alternateHeroStats]);
  return null;
}
