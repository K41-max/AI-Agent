import { tool } from "ai";
import { z } from "zod";
import { db } from "@/lib/db";

export const learnTools = {
  generateQuestions: tool({
    description: "指定科目・難易度で試験予想問題を生成する",
    inputSchema: z.object({
      subject: z.string(),
      difficulty: z.enum(["basic", "standard", "advanced"]),
      count: z.number().min(1).max(10).default(3),
    }),
    execute: async ({ subject, difficulty, count }) => {
      // 実際にはプロンプトを組み立てて LLM に生成させるか、テンプレートから生成
      return { subject, difficulty, count, instructions: "以下の形式で問題を生成..." };
    },
  }),
  evaluateAnswer: tool({
    description: "ユーザーの解答を採点し、弱点をフィードバックする",
    inputSchema: z.object({
      subject: z.string(),
      question: z.string(),
      userAnswer: z.string(),
      correctAnswer: z.string(),
    }),
    execute: async ({ subject, question, userAnswer, correctAnswer }) => {
      const correct = userAnswer.trim() === correctAnswer.trim() ? 1 : 0;
      db.prepare(
        "INSERT INTO learn_history (subject, question, user_answer, correct) VALUES (?, ?, ?, ?)"
      ).run(subject, question, userAnswer, correct);
      return { correct: Boolean(correct), feedback: correct ? "正解です" : "復習が必要です" };
    },
  }),
  getWeaknessReport: tool({
    description: "科目ごとの誤答履歴から弱点を集計する",
    inputSchema: z.object({ subject: z.string() }),
    execute: async ({ subject }) => {
      const rows = db.prepare(
        "SELECT COUNT(*) as total, SUM(correct) as correct FROM learn_history WHERE subject = ?"
      ).get(subject) as { total: number; correct: number };
      return { subject, accuracy: rows.total ? rows.correct / rows.total : null };
    },
  }),
};