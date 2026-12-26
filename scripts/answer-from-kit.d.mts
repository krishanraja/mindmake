/** Types for scripts/answer-from-kit.mjs, read by src/test/answer-from-kit.test.ts. */
export interface AnswerKit {
  v: number;
  product_slug: string;
  question: string;
  title: string;
  h2s: string[];
  target: { kind: string; url: string | null; host: string; suggested_path: string | null };
}
export declare const addressOf: (kit: AnswerKit) => { slug: string; isNew: boolean };
export declare const startDraft: (kit: AnswerKit, today: string) => string;
export declare const checkDraft: (kit: AnswerKit, draft: string, current: string | null) => string;
export declare const isInside: (root: string, path: string) => boolean;
