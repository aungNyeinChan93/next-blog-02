'use server'

import { auth } from "@/lib/auth";
import { LoginSchema } from "@/lib/zod-schema/auth-zodSchema";

export async function signInAction(_initailState: any, formData: FormData) {
    const fields = Object.fromEntries(formData.entries());

    const { error, success, data: validateFields } = await LoginSchema.safeParseAsync({ ...fields });

    if (!success) {
        return {
            success,
            errors: {
                email: error?.format().email?._errors,
                password: error?.format().password?._errors,
            },
        };
    }

    try {
        const { user } = await auth.api.signInEmail({
            body: { ...validateFields, callbackURL: "/" },
        });
        if (!user) {
            return { success: false, errors: { other: "login fail" } };
        }
        return { success: true, message: "register success" };
    } catch (error) {
        return {
            success: false,
            errors: {
                other: error instanceof Error ? error?.message : "Login Fail",
            },
        };
    }
}