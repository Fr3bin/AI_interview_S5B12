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

    const interviews = await prisma.interview.findMany({
      where: { userId: session.user.id },
      orderBy: { createdAt: "desc" },
      include: {
        _count: { select: { messages: true, codeSubmissions: true } },
      },
    });

    return NextResponse.json(interviews);
  } catch (error) {
    console.error("Fetch interviews error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { title, difficulty, language, duration } = await req.json();

    const interview = await prisma.interview.create({
      data: {
        title: title || "Technical Interview",
        difficulty: difficulty || "MEDIUM",
        language: language || "javascript",
        duration: duration || 45,
        userId: session.user.id,
        status: "IN_PROGRESS",
        startedAt: new Date(),
      },
    });

    // Create initial system message
    await prisma.message.create({
      data: {
        content: `Welcome to your technical interview! I'm your AI interviewer. Today we'll be working with ${language || "JavaScript"}. I'll ask you technical questions, give you coding challenges, and evaluate your problem-solving approach. Let's get started!\n\nWhat area would you like to focus on? (e.g., algorithms, data structures, system design, web development)`,
        role: "assistant",
        interviewId: interview.id,
      },
    });

    return NextResponse.json(interview, { status: 201 });
  } catch (error) {
    console.error("Create interview error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
