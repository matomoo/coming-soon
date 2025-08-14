// lib/validations.ts
import { z } from "zod";

// Kita membuat sebuah 'skema' atau cetakan aturan untuk form kita.
export const waitlistSchema = z.object({
  // Untuk field 'email':
  email: z
    .string() // Harus berupa string
    .min(1, { message: "Email tidak boleh kosong." }) // Aturan 1: Tidak boleh kosong
    .email({ message: "Format email tidak valid." }), // Aturan 2: Harus format email
  terms: z.boolean().refine((val) => val === true, {
    message: "Anda harus menyetujui syarat dan ketentuan.",
  }),
});

// Ini akan menghasilkan tipe TypeScript secara otomatis dari skema kita.
// Sangat berguna untuk type-safety!
export type WaitlistFormValues = z.infer<typeof waitlistSchema>;
