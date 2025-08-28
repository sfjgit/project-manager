// import { NextResponse } from "next/server";
// import {users, User} from "@/lib/users";

// export async function POST(req:Request){
//     try{
//         const body=await req.json()
//         const {username,password}=body

//         if(!username || !password){
//             return NextResponse.json(
//                 {error:'Username and password are needed'},
//             )
//         }

//         const user=users.find(
//             (u)=>u.username===username && u.password===password)
        
//         if(!user){
//             return NextResponse.json(
//                 {message:'Invalid credentials'},
//                 {status:401}
//             )
//         }

//         const access_token='fake-access-token'
//         const refresh_token='fake-refresh-token'

//         return NextResponse.json(
//             {message:'Login Successfull!!', access_token, refresh_token},
//             {status:201}
//         )
//     }catch(error){
//         return NextResponse.json(
//             {error:'Something went wrong'},
//             {status:500}
//         )
//     }
// }



import { NextResponse } from "next/server";
import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";

const prisma = new PrismaClient();
const JWT_SECRET = process.env.JWT_SECRET || "supersecret";

export async function POST(req: Request) {
  try {
    const { email, password } = await req.json();

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const isValid = await bcrypt.compare(password, user.password);
    if (!isValid) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 });
    }

    const token = jwt.sign({ id: user.id, email: user.email }, JWT_SECRET, { expiresIn: "1h" });

    return NextResponse.json({ message: "Login successful", token });
  } catch (err) {
    return NextResponse.json({ error: "Server error" }, { status: 500 });
  }
}