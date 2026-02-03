import { NextRequest, NextResponse } from "next/server";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, company } = body;

    // Validate required fields
    if (!name || !email) {
      return NextResponse.json(
        { error: "Name and email are required" },
        { status: 400 },
      );
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return NextResponse.json(
        { error: "Invalid email format" },
        { status: 400 },
      );
    }

    // In a real application, you would:
    // 1. Store the data in a database
    // 2. Send to a CRM like HubSpot, Mailchimp, ConvertKit
    // 3. Send a confirmation email
    // 4. Trigger any automations

    // For now, we'll just log and return success
    console.log("New waitlist signup:", {
      name,
      email,
      company: company || "Not provided",
      timestamp: new Date().toISOString(),
    });

    // Simulate a small delay to show loading state
    await new Promise((resolve) => setTimeout(resolve, 500));

    return NextResponse.json(
      {
        success: true,
        message: "Successfully added to waitlist",
        data: { name, email },
      },
      { status: 200 },
    );
  } catch (error) {
    console.error("Waitlist error:", error);
    return NextResponse.json(
      { error: "Internal server error" },
      { status: 500 },
    );
  }
}

export async function GET() {
  return NextResponse.json(
    { message: "Waitlist API - Use POST to submit" },
    { status: 200 },
  );
}
