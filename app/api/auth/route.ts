import { NextResponse } from 'next/server';
import bcrypt from 'bcryptjs';
import { prisma } from "@/lib/prisma";
import generateToken from '@/lib/generateToken';


export async function POST(request: Request) {
    try {
        const body = await request.json()
        const { name, email, password, type } = body;

        if (type === 'register') {
            const existingUser = await prisma.user.findUnique({ where: { email } });
            if (existingUser) {
                return NextResponse.json({ error: 'User with this email already exists', status: 400 });
            }
            const newUser = await prisma.user.create({
                data: {
                    name,
                    email,
                    password: await bcrypt.hash(password, 10),
                },
            });

            const response = NextResponse.json({ user: { id: newUser.id, name: newUser.name, email: newUser.email }, status: 200 });
            response.cookies.set('auth-token', generateToken(newUser), {
                httpOnly: true,
                secure: true,
                sameSite: 'strict',
            });
            return response;

        }

        else if (type === 'login') {
            const user = await prisma.user.findUnique({ where: { email } });
            if (!user) {
                return NextResponse.json({ error: 'Invalid Credentials, Please try again!', status: 400 });
            }
            const isPasswordValid = await bcrypt.compare(password, user.password);
            if (!isPasswordValid) {
                return NextResponse.json({ error: 'Invalid Credentials, Please try again!', status: 400 });
            }
            const response = NextResponse.json({ user: { id: user.id, name: user.name, email: user.email }, status: 200 });
            response.cookies.set('auth-token', generateToken(user), {
                httpOnly: true,
                secure: true,
                sameSite: 'strict',
            });
            return response;
        }
        else if (type === 'logout') {
            const response = NextResponse.json({ message: 'Logged out successfully', status: 200 });
            response.cookies.delete('auth-token');
            return response;
        }
    } catch (error) {
        console.log(error);

        return NextResponse.json({ error: 'Something went wrong', status: 500 });
    }
}
