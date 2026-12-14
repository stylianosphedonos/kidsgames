import { historyTopics } from "./history";
import { languageTopics } from "./language";
import { languageMore } from "./language.more";
import { mathsTopics } from "./maths";
import { mathsMore } from "./maths.more";
import { waveTopics } from "./wave";
import { wave2Topics } from "./wave2";
import { wave3Topics } from "./wave3";
import { wave4Topics } from "./wave4";
import { wave5Topics } from "./wave5";
import { wave6Topics } from "./wave6";
import { wave7Topics } from "./wave7";
import { worldTopics } from "./world";
import type { Topic } from "./types";

export const bundledTopics: Topic[] = [
  ...languageTopics,
  ...languageMore,
  ...mathsTopics,
  ...mathsMore,
  ...worldTopics,
  ...historyTopics,
  ...waveTopics,
  ...wave2Topics,
  ...wave3Topics,
  ...wave4Topics,
  ...wave5Topics,
  ...wave6Topics,
  ...wave7Topics,
];
