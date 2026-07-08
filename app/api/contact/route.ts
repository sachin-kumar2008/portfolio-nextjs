import { NextResponse } from "next/server";
import { db } from "../../../config/db.jsx";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    
    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (!name || !email || !message) {
      return NextResponse.json(
        { success: false, message: "Name, email, and message are required." },
        { status: 400 }
      );
    }

  //  const result = await db.execute(`
  //     CREATE TABLE IF NOT EXISTS contact_messages (
  //       id INT AUTO_INCREMENT PRIMARY KEY,
  //       name VARCHAR(100) NOT NULL,
  //       email VARCHAR(255) NOT NULL,
  //       message TEXT NOT NULL,
  //       created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
  //     )
  //   `);
  //   console.log("Table creation result:", result);

   const [result] = await db.execute(
  "INSERT INTO contact_messages (name, email, message) VALUES (?, ?, ?)",
  [name, email, message]
);

console.log("Insert Result:", result);
    return NextResponse.json({ success: true });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Unable to save your message.";
    console.error("Contact API error:", error);

    return NextResponse.json({ success: false, message }, { status: 500 });
  }
}
