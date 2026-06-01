import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  console.log("Seeding database...");

  // Create demo users
  const hashedPassword = await bcrypt.hash("password123", 12);

  const candidate = await prisma.user.upsert({
    where: { email: "candidate@demo.com" },
    update: {},
    create: {
      name: "John Doe",
      email: "candidate@demo.com",
      password: hashedPassword,
      role: "CANDIDATE",
    },
  });

  const interviewer = await prisma.user.upsert({
    where: { email: "interviewer@demo.com" },
    update: {},
    create: {
      name: "Jane Smith",
      email: "interviewer@demo.com",
      password: hashedPassword,
      role: "INTERVIEWER",
    },
  });

  // Create sample interviews
  const interview1 = await prisma.interview.create({
    data: {
      title: "JavaScript Technical Interview",
      status: "COMPLETED",
      difficulty: "MEDIUM",
      language: "javascript",
      duration: 45,
      score: 82,
      feedback: "Great performance! Strong understanding of closures and async patterns.",
      startedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000),
      completedAt: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000 + 45 * 60 * 1000),
      userId: candidate.id,
    },
  });

  const interview2 = await prisma.interview.create({
    data: {
      title: "Python Algorithm Interview",
      status: "COMPLETED",
      difficulty: "HARD",
      language: "python",
      duration: 60,
      score: 75,
      feedback: "Good problem-solving approach. Could improve on time complexity optimization.",
      startedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000),
      completedAt: new Date(Date.now() - 3 * 24 * 60 * 60 * 1000 + 60 * 60 * 1000),
      userId: candidate.id,
    },
  });

  await prisma.interview.create({
    data: {
      title: "TypeScript System Design",
      status: "COMPLETED",
      difficulty: "MEDIUM",
      language: "typescript",
      duration: 45,
      score: 90,
      feedback: "Excellent system design thinking. Well-structured solution.",
      startedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000),
      completedAt: new Date(Date.now() - 1 * 24 * 60 * 60 * 1000 + 45 * 60 * 1000),
      userId: candidate.id,
    },
  });

  // Add messages to interviews
  await prisma.message.createMany({
    data: [
      {
        content: "Welcome! Let's start with JavaScript fundamentals. Can you explain closures?",
        role: "assistant",
        interviewId: interview1.id,
      },
      {
        content: "A closure is a function that has access to variables from its outer scope even after the outer function has returned.",
        role: "user",
        interviewId: interview1.id,
        userId: candidate.id,
      },
      {
        content: "Excellent explanation! Can you give a practical example of when closures are useful?",
        role: "assistant",
        interviewId: interview1.id,
      },
    ],
  });

  // Add code submissions
  await prisma.codeSubmission.createMany({
    data: [
      {
        code: "function twoSum(nums, target) {\n  const map = new Map();\n  for (let i = 0; i < nums.length; i++) {\n    const complement = target - nums[i];\n    if (map.has(complement)) return [map.get(complement), i];\n    map.set(nums[i], i);\n  }\n  return [];\n}",
        language: "javascript",
        output: "[0, 1]",
        isCorrect: true,
        executionTime: 12,
        interviewId: interview1.id,
        userId: candidate.id,
      },
      {
        code: "def merge_sort(arr):\n    if len(arr) <= 1:\n        return arr\n    mid = len(arr) // 2\n    left = merge_sort(arr[:mid])\n    right = merge_sort(arr[mid:])\n    return merge(left, right)",
        language: "python",
        output: "[1, 2, 3, 4, 5]",
        isCorrect: true,
        executionTime: 8,
        interviewId: interview2.id,
        userId: candidate.id,
      },
    ],
  });

  console.log("Database seeded successfully!");
  console.log(`  - Created user: ${candidate.email} (password: password123)`);
  console.log(`  - Created user: ${interviewer.email} (password: password123)`);
  console.log(`  - Created ${3} sample interviews`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
