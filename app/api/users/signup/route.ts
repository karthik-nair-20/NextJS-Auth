import User from "@/models/userModel";
import connectToDb from "@/dbconfig/dbconfig";
import { NextResponse, NextRequest } from "next/server";
import bcrypt from "bcryptjs";
import { sendEmail } from "@/helper/mailer";

connectToDb();

export async function POST(request: NextRequest) {
  try {
    const reqBody = await request.json();
    const { username, email, password } = reqBody;
    const user = await User.findOne({ email });
    if(user) {
      return NextResponse.json({ message: "User already exists" }, { status: 400 });
    }
    //hash password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    const newUser = new User({
      username,
      email,
      password: hashedPassword,
    })
    const savedUser = await newUser.save();

    //send mail
    await sendEmail({email, emailType: "VERIFY", userId: savedUser._id});


    return NextResponse.json({ message: "User created successfully", success:  true }, { status: 201 });
  } catch(error) {
    return NextResponse.json({ message: "Internal Server Error", success: false, error }, { status: 500 });
  }
}