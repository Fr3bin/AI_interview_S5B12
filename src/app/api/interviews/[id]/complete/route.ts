import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

export async function POST(
  req: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id: interviewId } = await params;

    // Get the interview messages to calculate a score
    const messages = await prisma.message.findMany({
      where: { interviewId },
    });

    const codeSubmissions = await prisma.codeSubmission.findMany({
      where: { interviewId },
    });

    // Calculate a score based on interaction quality
    const messageCount = messages.filter((m) => m.role === "user").length;
    const correctSubmissions = codeSubmissions.filter((s) => s.isCorrect).length;

    let score = 50; // Base score
    score += Math.min(messageCount * 5, 25); // Engagement bonus
    score += Math.min(correctSubmissions * 10, 25); // Code correctness bonus
    score = Math.min(score, 100);

    // Generate feedback
    const feedback = generateFeedback(score, messageCount, correctSubmissions);

    const interview = await prisma.interview.update({
      where: { id: interviewId },
      data: {
        status: "COMPLETED",
        completedAt: new Date(),
        score,
        feedback,
      },
    });

    return NextResponse.json(interview);
  } catch (error) {
    console.error("Complete interview error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

function generateFeedback(
  score: number,
  messageCount: number,
  correctSubmissions: number
): string {
  const parts: string[] = [];

  if (score >= 80) {
    parts.push("Excellent performance! You demonstrated strong technical knowledge and problem-solving skills.");
  } else if (score >= 60) {
    parts.push("Good performance. You showed solid understanding of the concepts discussed.");
  } else {
    parts.push("There's room for improvement. Consider reviewing the topics discussed in this interview.");
  }

  if (messageCount > 5) {
    parts.push("Great engagement throughout the interview.");
  }

  if (correctSubmissions > 0) {
    parts.push(`You successfully completed ${correctSubmissions} coding challenge(s).`);
  }

  parts.push("Keep practicing and you'll continue to improve!");

  return parts.join(" ");
}
