import { NextResponse } from "next/server";
import dbConnect from "@/lib/mongodb";
import Subcategory from "@/models/Subcategory";

export async function GET(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await dbConnect();
    const { id } = await params;
    const subcategory = await Subcategory.findById(id).populate("category");
    if (!subcategory) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(subcategory);
  } catch (error) {
    return NextResponse.json({ error: "Failed to fetch subcategory" }, { status: 500 });
  }
}

export async function PUT(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await dbConnect();
    const { id } = await params;
    const body = await req.json();
    const subcategory = await Subcategory.findByIdAndUpdate(id, body, { new: true, runValidators: true });
    if (!subcategory) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(subcategory);
  } catch (error) {
    return NextResponse.json({ error: "Failed to update subcategory" }, { status: 500 });
  }
}

export async function DELETE(req: Request, { params }: { params: Promise<{ id: string }> }) {
  try {
    await dbConnect();
    const { id } = await params;
    const subcategory = await Subcategory.findByIdAndDelete(id);
    if (!subcategory) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json({ message: "Subcategory deleted" });
  } catch (error) {
    return NextResponse.json({ error: "Failed to delete subcategory" }, { status: 500 });
  }
}
