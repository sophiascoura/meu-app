'use client'
'use client'

import { authClient } from "@/lib/auth.client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Spinner } from "@/components/ui/spinner";
import { useRouter } from "next/navigation";
import { useState } from "react";


export default function RegisterForm() {
  const router = useRouter(); // ✅ usar router em vez de redirect() direto
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function handleRegister(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    const formData = new FormData(event.currentTarget);
    const name = formData.get("name") as string;
    const email = formData.get("email") as string;
    const senha = formData.get("senha") as string;

    setLoading(true);

    await authClient.signUp.email(
      {
        name,
        email,
        password: senha,
      },
      {
        onSuccess: () => {
          router.push("/login"); // ✅ redireciona corretamente
        },
        onError: (ctx) => {
          setError(ctx.error.message || "Erro ao cadastrar");
        },
      }
    );

    setLoading(false);
  }

  return (
    <form
      onSubmit={handleRegister}
      className="flex flex-col gap-4 max-w-sm mx-auto mt-10"
    >
      <Input name="name" placeholder="Nome completo" required />
      <Input name="email" type="email" placeholder="E-mail" required />
      <Input name="senha" type="password" placeholder="Senha" required />

      <Button disabled={loading} type="submit">
        {loading ? <Spinner /> : "Cadastrar"}
      </Button>

      {error && <p className="text-red-500 text-sm mt-2">{error}</p>}
    </form>
  );
}
