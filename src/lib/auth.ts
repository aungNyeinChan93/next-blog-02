import { betterAuth } from "better-auth";
import { drizzleAdapter } from "better-auth/adapters/drizzle";
import { db } from "@/database/drizzle"; // your drizzle instance
import * as schema from '@/database/db/schema';
import { sendEmailVarification } from "./email/sendEmailVerification";
import { nextCookies } from "better-auth/next-js";


export const auth = betterAuth({
    database: drizzleAdapter(db, {
        provider: "pg",
        schema: { ...schema }
    }),
    emailAndPassword: {
        enabled: true,
        autoSignIn: false,
        requireEmailVerification: false,
    },
    // emailVerification: {
    //     autoSignInAfterVerification: true,
    //     sendOnSignUp: true,
    //     sendVerificationEmail: async ({ user, url }) => {
    //         await sendEmailVarification({ user, url })
    //     }
    // },
    socialProviders: {
        github: {
            clientId: process.env.GITHUB_CLIENT_ID as string,
            clientSecret: process.env.GITHUB_CLIENT_SECRET as string,
        },
    },
    plugins: [nextCookies()],
    user: {
        additionalFields: {
            role: {
                type: 'string',
                defaultValue: 'user'
            }
        }
    }
});