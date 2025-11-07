import { z } from 'zod';

const signInSchema = z.object({
  email: z.email().min(1, {error: "Email address is required"}),
  password: z.string().min(1, {error: "Password is required"})
})

// take type from zod schema
type signInType = z.infer<typeof signInSchema>;

export { signInSchema, type signInType }