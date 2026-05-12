export interface WalkthroughStep {
  title: string;
  content: string;
  warning?: string;
  tip?: string;
}

export interface Mission {
  slug: string;
  title: string;
  description: string;
  goldMedalRequirements?: string[];
  tips?: string[];
  walkthrough?: WalkthroughStep[];
}

export interface Chapter {
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  location: string;
  missions: Mission[];
}

export interface GameGuide {
  slug: string;
  title: string;
  titleEn: string;
  description: string;
  coverImage: string;
  chapters: Chapter[];
}
