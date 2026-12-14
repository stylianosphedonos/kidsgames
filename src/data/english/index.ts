import type { Topic } from "../types";
import { englishA } from "./a";
import { englishB } from "./b";
import { englishC } from "./c";
import { englishD } from "./d";
import { englishE } from "./e";
import { englishSt } from "./st";

// English-language games shown instead of the Greek-language ones when the app is in English.
export const englishTopics: Topic[] = [...englishA, ...englishB, ...englishC, ...englishD, ...englishE, ...englishSt];
