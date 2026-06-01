import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function GET() {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;

    const [
      totalInterviews,
      completedInterviews,
      interviews,
      codeSubmissions,
    ] = await Promise.all([
      prisma.interview.count({ where: { userId } }),
      prisma.interview.count({ where: { userId, status: "COMPLETED" } }),
      prisma.interview.findMany({
        where: { userId },
        orderBy: { createdAt: "desc" },
        take: 20,
        select: {
          id: true,
          score: true,
          difficulty: true,
          language: true,
          createdAt: true,
          status: true,
          duration: true,
        },
      }),
      prisma.codeSubmission.findMany({
        where: { userId },
        select: {
          language: true,
          isCorrect: true,
          executionTime: true,
          createdAt: true,
        },
      }),
    ]);

    const completedWithScores = interviews.filter((i) => i.score !== null);
    const averageScore =
      completedWithScores.length > 0
        ? Math.round(
            completedWithScores.reduce((acc, i) => acc + (i.score || 0), 0) /
              completedWithScores.length
          )
        : 0;

    // Language distribution
    const langMap = new Map<string, number>();
    interviews.forEach((i) => {
      langMap.set(i.language, (langMap.get(i.language) || 0) + 1);
    });
    const languageDistribution = Array.from(langMap.entries()).map(
      ([language, count]) => ({ language, count })
    );

    // Difficulty distribution
    const diffMap = new Map<string, number>();
    interviews.forEach((i) => {
      diffMap.set(i.difficulty, (diffMap.get(i.difficulty) || 0) + 1);
    });
    const difficultyDistribution = Array.from(diffMap.entries()).map(
      ([difficulty, count]) => ({ difficulty, count })
    );

    // Score history
    const scoreHistory = completedWithScores
      .map((i) => ({
        date: i.createdAt.toISOString().split("T")[0],
        score: i.score || 0,
      }))
      .reverse();

    // Total coding time from submissions
    const totalCodingTime = codeSubmissions.reduce(
      (acc, s) => acc + (s.executionTime || 0),
      0
    );

    const successRate =
      codeSubmissions.length > 0
        ? Math.round(
            (codeSubmissions.filter((s) => s.isCorrect).length /
              codeSubmissions.length) *
              100
          )
        : 0;

    return NextResponse.json({
      totalInterviews,
      completedInterviews,
      averageScore,
      totalCodingTime,
      successRate,
      languageDistribution,
      difficultyDistribution,
      scoreHistory,
      recentInterviews: interviews.slice(0, 5),
    });
  } catch (error) {
    console.error("Analytics error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
