import { languageTopics } from "./language";
import { mathsTopics } from "./maths";
import type { Topic } from "./types";

export const bundledTopics: Topic[] = [...languageTopics, ...mathsTopics];
