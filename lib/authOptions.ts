import { fetchApi } from "@/services/utlis/fetchApi";
import type { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";


export const authOptions: NextAuthOptions = {
    providers: [
        CredentialsProvider({
            name: "Login",
            id: "credentials",
            credentials: {
                email: { label: "Email", type: "email" },
                password: { label: "Password", type: "password" }
            },
            async authorize(credentials: any): Promise<any> {
                console.log("The credential value is:", credentials);
                try {
                    if (!credentials?.email || !credentials?.password) {
                        return null;
                    }
                    const employeeCredentials = {
                        email: credentials.email,
                        password: credentials.password,
                    }
                    const response = await fetchApi(`/employee/login`, { method: "POST", body: employeeCredentials });
                    if (!response.success) {
                        return null;
                    }

                    const employee = response.employee;
                    return {
                        id: (employee._id as string),
                        email: employee.email,
                        name: employee.name,
                        role: employee.role,
                        image: employee.image,
                    };

                } catch (error) {
                    return null;
                }

            }
        })
    ],
    callbacks: {
        session: ({ session, token }) => {
            return {
                ...session,
                employee: {
                    ...session.user,
                    id: token.id,
                    role: token.role,
                },
            };
        },
        jwt: ({ token, user }) => {
            if (user) {
                const u = user as unknown as any;
                return {
                    ...token,
                    id: u.id,
                    role: u.role,
                };
            }
            return token;
        },
    },
    pages: {
        signIn: "/",
    },
    session: {
        strategy: "jwt"
    },
    secret: process.env.NEXTAUTH_SECRET
}