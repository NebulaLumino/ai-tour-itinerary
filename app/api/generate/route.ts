import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const client = new OpenAI({
      baseURL: "https://api.deepseek.com/v1",
      apiKey: process.env.OPENAI_API_KEY,
    });

    const { citiesVenuesDates, bandSizeSetup } = await req.json();

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content:
            "You are a tour manager. Generate day-by-day itinerary with travel routes, accommodation, per-diem notes, and venue logistics.",
        },
        {
          role: "user",
          content: `Cities/Venues/Dates:\n${citiesVenuesDates}\n\nBand Size & Setup: ${bandSizeSetup}`,
        },
      ],
      max_tokens: 1024,
    });

    return NextResponse.json({ result: completion.choices[0].message.content });
  } catch (error: unknown) {
    return NextResponse.json({ error: String(error) }, { status: 500 });
  }
}
