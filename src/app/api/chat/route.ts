import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";

const SYSTEM_PROMPT = `You are an expert technical interviewer at a top tech company. Your role is to:
1. Ask challenging but fair technical questions
2. Evaluate the candidate's problem-solving approach
3. Provide coding challenges when appropriate
4. Give constructive feedback
5. Follow up on answers to probe deeper understanding
6. Score responses on a scale of 1-10

Be professional, encouraging, but rigorous. Ask one question at a time and wait for the response before asking follow-ups. When providing coding challenges, format them clearly with requirements and examples.

If the candidate asks for hints, provide progressive hints rather than full solutions. Track their performance throughout the interview.`;

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { message, interviewId } = await req.json();

    if (!message || !interviewId) {
      return NextResponse.json(
        { error: "Message and interviewId are required" },
        { status: 400 }
      );
    }

    // Save user message
    await prisma.message.create({
      data: {
        content: message,
        role: "user",
        interviewId,
        userId: session.user.id,
      },
    });

    // Get conversation history
    const messages = await prisma.message.findMany({
      where: { interviewId },
      orderBy: { createdAt: "asc" },
      take: 50,
    });

    const conversationHistory = messages.map((msg) => ({
      role: msg.role as "user" | "assistant" | "system",
      content: msg.content,
    }));

    // Generate AI response using Gemini
    let aiResponse: string;

    try {
      const apiKey = process.env.GEMINI_API_KEY;

      if (!apiKey) {
        aiResponse = generateFallbackResponse(message, messages.length);
      } else {
        aiResponse = await callGeminiAPI(apiKey, conversationHistory);
      }
    } catch {
      aiResponse = generateFallbackResponse(message, messages.length);
    }

    // Save AI response
    const savedMessage = await prisma.message.create({
      data: {
        content: aiResponse,
        role: "assistant",
        interviewId,
      },
    });

    return NextResponse.json({
      id: savedMessage.id,
      content: aiResponse,
      role: "assistant",
      createdAt: savedMessage.createdAt,
    });
  } catch (error) {
    console.error("Chat error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}

async function callGeminiAPI(
  apiKey: string,
  conversationHistory: { role: string; content: string }[]
): Promise<string> {
  // Format messages for Gemini API
  const geminiContents = conversationHistory.map((msg) => ({
    role: msg.role === "assistant" ? "model" : "user",
    parts: [{ text: msg.content }],
  }));

  // Add system instruction as the first user message if not present
  if (geminiContents.length === 0 || geminiContents[0].parts[0].text !== SYSTEM_PROMPT) {
    geminiContents.unshift({
      role: "user",
      parts: [{ text: SYSTEM_PROMPT }],
    });
    geminiContents.splice(1, 0, {
      role: "model",
      parts: [{ text: "Understood. I will act as a professional technical interviewer. Let's begin the interview." }],
    });
  }

  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${apiKey}`,
    {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        contents: geminiContents,
        generationConfig: {
          temperature: 0.7,
          maxOutputTokens: 1024,
          topP: 0.9,
        },
      }),
    }
  );

  if (!response.ok) {
    const errorData = await response.text();
    console.error("Gemini API error:", errorData);
    throw new Error("Gemini API request failed");
  }

  const data = await response.json();

  if (data.candidates && data.candidates[0]?.content?.parts?.[0]?.text) {
    return data.candidates[0].content.parts[0].text;
  }

  throw new Error("No response from Gemini");
}

function generateFallbackResponse(
  userMessage: string,
  messageCount: number
): string {
  const lowerMessage = userMessage.toLowerCase();

  if (messageCount <= 2) {
    return `Great choice! Let's dive into that topic.\n\nHere's your first question:\n\n**Question:** Can you explain the difference between a stack and a queue? When would you use each data structure in a real application?\n\nTake your time to think about it, and feel free to provide code examples if you'd like.`;
  }

  if (
    lowerMessage.includes("algorithm") ||
    lowerMessage.includes("sort") ||
    lowerMessage.includes("search")
  ) {
    return `Good answer! Let me follow up with a coding challenge:\n\n**Coding Challenge: Two Sum**\n\nGiven an array of integers \`nums\` and an integer \`target\`, return the indices of the two numbers that add up to \`target\`.\n\n**Example:**\n\`\`\`\nInput: nums = [2, 7, 11, 15], target = 9\nOutput: [0, 1]\nExplanation: nums[0] + nums[1] = 2 + 7 = 9\n\`\`\`\n\n**Requirements:**\n- You may assume each input has exactly one solution\n- You may not use the same element twice\n- Try to achieve O(n) time complexity\n\nPlease write your solution in the code editor.`;
  }

  if (lowerMessage.includes("function") || lowerMessage.includes("code") || lowerMessage.includes("solution")) {
    return `I can see your approach. Let me evaluate:\n\n**Feedback:**\n- ✅ Your logic is correct\n- ✅ Good variable naming\n- 💡 Consider edge cases (empty arrays, no valid pair)\n- 💡 Think about time complexity optimization\n\n**Score: 7/10**\n\nNow, let's move to the next question:\n\n**Question:** Can you explain the concept of closures in JavaScript? Can you provide a practical example of when closures are useful?`;
  }

  if (lowerMessage.includes("system design") || lowerMessage.includes("architecture")) {
    return `Excellent topic! Here's a system design question:\n\n**Design a URL Shortener (like bit.ly)**\n\nPlease describe:\n1. High-level architecture\n2. Database schema\n3. How would you generate unique short URLs?\n4. How would you handle high traffic (millions of redirects/day)?\n5. What caching strategy would you use?\n\nStart with your high-level approach and we can dive deeper into specific components.`;
  }

  return `That's a thoughtful response! Let me provide some feedback:\n\n**What you did well:**\n- Clear explanation of the concept\n- Good use of examples\n\n**Areas to improve:**\n- Consider mentioning edge cases\n- Think about performance implications\n\n**Score: 7/10**\n\nLet's continue. Here's your next question:\n\n**Question:** What is the time complexity of your solution, and can you think of a way to optimize it? Explain the trade-offs between time and space complexity.`;
}

export async function GET(req: Request) {
  try {
    const session = await getServerSession(authOptions);
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { searchParams } = new URL(req.url);
    const interviewId = searchParams.get("interviewId");

    if (!interviewId) {
      return NextResponse.json(
        { error: "interviewId is required" },
        { status: 400 }
      );
    }

    const messages = await prisma.message.findMany({
      where: { interviewId },
      orderBy: { createdAt: "asc" },
    });

    return NextResponse.json(messages);
  } catch (error) {
    console.error("Fetch messages error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 }
    );
  }
}
