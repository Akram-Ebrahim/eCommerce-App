import { z } from 'zod';

const signUpSchema = z.object({
  firstName: z.string().min(1, {error: "First name is required"}),
  lastName: z.string().min(1, {error: "Last name is required"}),
  email: z.email().min(1, {error: "Email address is required"}),
  password: z.string().min(8, {error: "Password must be at least 8 characters"})
  .regex(/.*[!@#$%^&*()_+{}|[\]\\:";'<>?,./].*/, { 
    error: "Password Should Contain at least 1 special character"
  }),
  confirmPassword: z.string().min(1, {error: "Confirm password must be at least 8 characters"})
}).refine((input) => input.password === input.confirmPassword, { 
  error: "Password and confirm password doesn't match",
  path: ["confirmPassword"]
})

// take type from zod schema
type signUpType = z.infer<typeof signUpSchema>;

export { signUpSchema, type signUpType }