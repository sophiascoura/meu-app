'use client'

import { authClient } from "@/lib/auth.client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function RegisterForm() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  function handleRegister(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const senha = formData.get("senha") as string;

    authClient.signUp.email(
      {
        name,
        email,
        password: senha,
      },
      {
        onSuccess: () => router.push("/dashboard"),
        onRequest: () => setLoading(true),
        onResponse: () => setLoading(false),
        onError: (ctx) => setError(ctx.error.message),
      }
    );
  }

  return (
    <form onSubmit={handleRegister} className="flex flex-col gap-4">
      <Input name="name" placeholder="Nome" required />
      <Input name="email" placeholder="E-mail" type="email" required />
      <Input name="senha" placeholder="Senha" type="password" required />

      <Button disabled={loading}>
        {loading ? <Spinner /> : "Registrar"}
      </Button>

      {error && <p className="text-red-500 text-sm">{error}</p>}
    </form>
  );
}
