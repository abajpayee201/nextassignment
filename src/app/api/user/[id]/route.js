import dbConnect from '../../../../../lib/mongodb';
import User from '../../../../../models/User';
import { NextResponse } from 'next/server';

export async function GET(request, { params }) {
  const { id } = await params; 
  await dbConnect();
  const user = await User.findById(id);
  return user ? NextResponse.json(user) : NextResponse.json({ error: "Not Found" }, { status: 404 });
}

export async function PUT(request, { params }) {
  const { id } = await params; 
  await dbConnect();
  const body = await request.json();
  const updatedUser = await User.findByIdAndUpdate(id, body, { new: true });
  return NextResponse.json({ success: true, data: updatedUser });
}

export async function DELETE(request, { params }) {
  const { id } = await params; 
  await dbConnect();
  await User.findByIdAndDelete(id);
  return NextResponse.json({ success: true, message: "User deleted" });
}
