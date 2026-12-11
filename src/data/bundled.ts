import { historyTopics } from "./history";
import { languageTopics } from "./language";
import { languageMore } from "./language.more";
import { mathsTopics } from "./maths";
import { mathsMore } from "./maths.more";
import { worldTopics } from "./world";
import type { Topic } from "./types";

export const bundledTopics: Topic[] = [
  ...languageTopics,
  ...languageMore,
  ...mathsTopics,
  ...mathsMore,
  ...worldTopics,
  ...historyTopics,
];
