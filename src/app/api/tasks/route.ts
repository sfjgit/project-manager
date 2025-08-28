import { NextResponse } from "next/server";
import prisma from "@/lib/prisma"; 


export async function GET() {
  try {
    
    const tasks = await prisma.task.findMany({
      where: { assigneeId: "user123" }, 
      orderBy: { createdAt: "desc" },
    });

    return NextResponse.json(tasks);
  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: "Failed to fetch tasks" }, { status: 500 });
  }
}



