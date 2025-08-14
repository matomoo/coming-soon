// components/WaitlistForm.tsx
"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { waitlistSchema, WaitlistFormValues } from "@/lib/validations";
import { EmailIcon, ShieldIcon } from "../../public/icons/icon-collection";

export default function WaitlistForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<WaitlistFormValues>({
    resolver: zodResolver(waitlistSchema),
  });

  const onSubmit = async (data: WaitlistFormValues) => {
    console.log("Data form valid:", data);
    await new Promise((resolve) => setTimeout(resolve, 1000));
    alert(`Email "${data.email}" valid dan siap dikirim!`);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="flex flex-col sm:flex-row gap-2 w-full max-w-xl mx-auto ">
      <div className="flex-grow">
        <input
          {...register("email")}
          type="email"
          placeholder="Masukkan email Anda..."
          className="w-full px-4 py-3 rounded-md bg-slate-800 text-white border border-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-500"
        />
        <input
          type="checkbox"
          {...register("terms")}
        />
        <label className="text-slate-400 ml-2 text-sm">
          Anda harus menyetujui syarat dan ketentuan.
        </label>
        {errors.email && (
          <div className="text-red-400 text-sm mt-1 flex justify-center items-center gap-1"><EmailIcon />{errors.email.message}</div>
        )}
        {errors.terms && (
          <div className="text-red-400 text-sm mt-1 flex justify-center items-center gap-1"><ShieldIcon />{errors.terms.message}</div>
        )}
      </div>
      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-indigo-600 text-white px-6 py-3 rounded-md font-semibold hover:bg-indigo-700 transition-colors disabled:bg-indigo-400"
      >
        {isSubmitting ? "Memeriksa..." : "Saya Ingin Ikut Daftar Tunggu"}
      </button>
    </form>
  );
}