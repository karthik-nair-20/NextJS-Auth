import User from "@/models/userModel";
import connectToDb from "@/dbconfig/dbconfig";
import { NextResponse, NextRequest } from "next/server";

connectToDb();

export async function POST(request: NextRequest) {
  try {
    const reqBody = await request.json();
    const { token } = reqBody;
    console.log(token);
    const user = await User.findOne({ verifyToken: token, verifyTokenExpiry: {$gt: Date.now()} });

    if(!user) {
      return NextResponse.json({ message: "Invalid token" }, { status: 400 });
    }
    //hash password
    console.log(user);
    user.isVerfied = true;
    user.verifyToken = undefined;
    user.verifyTokenExpiry = undefined;
    await user.save();
    return NextResponse.json({ message: "User verified successfully", success:  true }, { status: 201 });
  } catch(error) {
    return NextResponse.json({ message: "Internal Server Error", success: false, error }, { status: 500 });
  }
}