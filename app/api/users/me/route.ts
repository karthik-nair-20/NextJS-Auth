import { NextRequest, NextResponse } from "next/server";
import { decodeTokenData } from "@/helper/decodeTokenData";
import User from "@/models/userModel";
import connectToDb from "@/dbconfig/dbconfig";

connectToDb();

export async function GET(request: NextRequest) {
  try {
    const userId = await decodeTokenData(request);
    const user = await User.findOne({ _id: userId }).select("-password");
    return NextResponse.json({
      mesaaage: "User found",
      data: user,
    });
  } catch (err) {
    return NextResponse.json(
      {
        message: "Error fetching user data",
        error: err instanceof Error ? err.message : String(err),
      },
      { status: 500 }
    );
  }
}
