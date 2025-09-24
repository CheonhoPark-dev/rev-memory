
export interface Verse {
  verse: number;
  text: string;
}

export interface Chapter {
  chapter: number;
  verses: Verse[];
}

export interface BibleData {
  book: string;
  chapters: Chapter[];
}

export enum MemorizationMode {
  TwoVerses = "2절 단위",
  Cross = "교차 암송",
  FiveVerses = "5절 단위",
  FullChapter = "장 전체",
}

export interface Range {
  start: number;
  end: number;
}

export interface Settings {
  darkMode: boolean;
  showHints: boolean;
  fontSize: number;
}

export interface Progress {
    [key: string]: string[]; // key is "chapter-mode", value is array of completed range strings "start-end"
}
