// import { NextResponse } from "next/server";
// import {users, User} from "@/lib/users";

// export async function POST(req: Request) {
//     try{
//         const body=await req.json()
//         const {username,password}=body

//         if(!username || !password){
//             return NextResponse.json(
//                 {error:"Username and password are required"}
//             )
//         }
//         const exists=users.find((u)=>u.username==username)
//         if(exists){
//             return NextResponse.json(
//                 {error:'User already exists'},
//                 {status:200}
//             )
//         }
//         users.push({username, password})
//         return NextResponse.json(
//             {message:'Signup Successfull', user: {username}},
//             {status:201}
//         )
//     } catch(error){
//         return NextResponse.json(
//             {error:'Something went wrong',status:500}
//         )
//     }
// }



import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

export async function POST(req: Request) {
  try {
    const { name, email, password } = await req.json();

    if (!name || !email || !password) {
      return NextResponse.json({ error: "All fields required" }, { status: 400 });
    }

    // check if user exists
    const existingUser = await prisma.user.findUnique({ where: { email } });
    if (existingUser) {
      return NextResponse.json({ error: "User already exists" }, { status: 400 });
    }

    // hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // save user
    const user = await prisma.user.create({
      data: { name, email, password: hashedPassword },
    });

    return NextResponse.json({ message: "Signup successful", user });
  } catch (err) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}
