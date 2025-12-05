"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function DiscountForm() {
    const router = useRouter();
    const [form, setForm] = useState({ name: "", phone: "", userId: "" });
    const [status, setStatus] = useState(null);

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus("loading");

        try {
            const res = await fetch("http://localhost:4053/api/details", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                },
                body: JSON.stringify(form),
            });

            if (!res.ok) {
                throw new Error("Failed to submit");
            }

            setStatus("success");
            setForm({ name: "", phone: "", userId: "" });
            router.push("/");
        } catch (err) {
            setStatus("error");
        }
    };

    return (
        <section className="w-full flex justify-center py-12 bg-slate-50">
            <form
                onSubmit={handleSubmit}
                className="w-full max-w-md rounded-2xl bg-white p-6 shadow-md space-y-4"
            >
                <h2 className="text-xl font-semibold text-slate-900 text-center">
                    Add your details & grab your discount
                </h2>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                        Full name
                    </label>
                    <input
                        type="text"
                        name="name"
                        value={form.name}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="Enter your name"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                        Phone
                    </label>
                    <input
                        type="tel"
                        name="phone"
                        value={form.phone}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="10-digit mobile number"
                    />
                </div>

                <div>
                    <label className="block text-sm font-medium text-slate-700 mb-1">
                        User ID
                    </label>
                    <input
                        type="text"
                        name="userId"
                        value={form.userId}
                        onChange={handleChange}
                        required
                        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                        placeholder="Your NutriGrow user ID"
                    />
                </div>

                <button
                    type="submit"
                    disabled={status === "loading"}
                    className="w-full rounded-full bg-indigo-600 py-2 text-sm font-semibold text-white hover:bg-indigo-700 disabled:opacity-60"
                >
                    {status === "loading" ? "Submitting..." : "Grab my discount"}
                </button>

                {status === "success" && (
                    <p className="text-xs text-green-600 text-center mt-1">
                        Details submitted! Your discount is on the way.
                    </p>
                )}
                {status === "error" && (
                    <p className="text-xs text-red-600 text-center mt-1">
                        Something went wrong. Please try again.
                    </p>
                )}
            </form>
        </section>
    );
}
