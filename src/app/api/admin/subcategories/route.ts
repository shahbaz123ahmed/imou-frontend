import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Subcategory from "@/models/Subcategory";
import "@/models/Category"; // Ensure Category is registered for populate

export async function GET() {
  try {
    await dbConnect();
    const subcategories = await Subcategory.find({}).populate("category").sort({ createdAt: -1 });
    return NextResponse.json(subcategories);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch subcategories" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    await dbConnect();
    const body = await req.json();
    const subcategory = await Subcategory.create(body);
    return NextResponse.json(subcategory, { status: 201 });
  } catch (error) {
    return NextResponse.json({ error: "Failed to create subcategory" }, { status: 500 });
  }
}
