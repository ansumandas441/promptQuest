import type { Mission } from "@/types/game";

import { introSettings } from "./intro-settings";
import { introBasics } from "./intro-basics";
import { introElements } from "./intro-elements";
import { introTips } from "./intro-tips";
import { techZeroShot } from "./tech-zero-shot";
import { techFewShot } from "./tech-few-shot";
import { techCot } from "./tech-cot";
import { techSelfConsistency } from "./tech-self-consistency";

export const MISSIONS: Record<string, Mission> = {
  "intro-settings": introSettings,
  "intro-basics": introBasics,
  "intro-elements": introElements,
  "intro-tips": introTips,
  "tech-zero-shot": techZeroShot,
  "tech-few-shot": techFewShot,
  "tech-cot": techCot,
  "tech-self-consistency": techSelfConsistency,
};
