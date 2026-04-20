import dbConnect from '../../../../lib/mongodb';
import User from '../../../../models/User';
import { NextResponse } from 'next/server';

export async function GET() {
  await dbConnect();
  const users = await User.find({});
  return NextResponse.json({ success: true, data: users });
}

export async function POST(request) {
  await dbConnect();
  const body = await request.json();
  const newUser = await User.create(body);
  return NextResponse.json({ success: true, data: newUser }, { status: 201 });
}
