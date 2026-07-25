"use client";

import { useState, type FormEvent } from "react";
import { MessageCircle, ChevronDown } from "lucide-react";
import { Field, Label, TextInput, TextArea, Select } from "./fields";
import { whatsappUrl } from "@/lib/whatsapp";

const needOptions = [
  "Comprar uma bomba",
  "Assistência em poço",
  "Perfuração de poço",
  "Bombeamento solar",
  "Hidrômetro",
  "Outros",
];

const contactPreferences = ["WhatsApp", "Ligação"];

/**
 * Formulário de orçamento. Não envia para backend: monta uma mensagem
 * organizada e abre o WhatsApp da empresa já preenchido.
 */
export function QuoteForm() {
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);

    const form = event.currentTarget;
    const data = new FormData(form);
    const get = (name: string) => (data.get(name) as string)?.trim() ?? "";

    const lines = [
      "Olá! Gostaria de solicitar um orçamento pelo site.",
      "",
      `*Nome:* ${get("nome")}`,
      `*Telefone:* ${get("telefone")}`,
      `*Cidade:* ${get("cidade")}`,
      `*Necessidade:* ${get("necessidade")}`,
    ];

    const produto = get("produto");
    if (produto) lines.push(`*Produto/serviço:* ${produto}`);

    const mensagem = get("mensagem");
    if (mensagem) lines.push(`*Mensagem:* ${mensagem}`);

    lines.push(`*Preferência de contato:* ${get("preferencia")}`);

    const url = whatsappUrl(lines.join("\n"));
    window.open(url, "_blank", "noopener,noreferrer");
    setSubmitting(false);
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-line bg-white p-6 shadow-card sm:p-8"
      noValidate
    >
      <div className="grid gap-5 sm:grid-cols-2">
        <Field>
          <Label htmlFor="nome" required>
            Nome
          </Label>
          <TextInput
            id="nome"
            name="nome"
            autoComplete="name"
            required
            placeholder="Seu nome"
          />
        </Field>

        <Field>
          <Label htmlFor="telefone" required>
            Telefone
          </Label>
          <TextInput
            id="telefone"
            name="telefone"
            type="tel"
            autoComplete="tel"
            required
            placeholder="(34) 9 0000-0000"
          />
        </Field>

        <Field>
          <Label htmlFor="cidade" required>
            Cidade
          </Label>
          <TextInput
            id="cidade"
            name="cidade"
            autoComplete="address-level2"
            required
            placeholder="Sua cidade"
          />
        </Field>

        <Field>
          <Label htmlFor="necessidade" required>
            Tipo de necessidade
          </Label>
          <div className="relative">
            <Select id="necessidade" name="necessidade" required defaultValue="">
              <option value="" disabled>
                Selecione uma opção
              </option>
              {needOptions.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </Select>
            <ChevronDown
              aria-hidden
              className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted"
            />
          </div>
        </Field>

        <Field className="sm:col-span-2">
          <Label htmlFor="produto">Produto ou serviço (opcional)</Label>
          <TextInput
            id="produto"
            name="produto"
            placeholder="Ex.: bomba submersa, hidrômetro, perfuração..."
          />
        </Field>

        <Field className="sm:col-span-2">
          <Label htmlFor="mensagem">Mensagem</Label>
          <TextArea
            id="mensagem"
            name="mensagem"
            placeholder="Descreva sua necessidade: profundidade do poço, vazão, distância, aplicação..."
          />
        </Field>

        <Field className="sm:col-span-2">
          <Label htmlFor="preferencia" required>
            Preferência de contato
          </Label>
          <div className="relative">
            <Select
              id="preferencia"
              name="preferencia"
              required
              defaultValue="WhatsApp"
            >
              {contactPreferences.map((opt) => (
                <option key={opt} value={opt}>
                  {opt}
                </option>
              ))}
            </Select>
            <ChevronDown
              aria-hidden
              className="pointer-events-none absolute right-3 top-1/2 size-4 -translate-y-1/2 text-muted"
            />
          </div>
        </Field>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#25D366] px-6 py-3.5 text-base font-semibold text-white transition-colors hover:bg-[#1FB855] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:opacity-60"
      >
        <MessageCircle className="size-5" aria-hidden />
        Enviar pelo WhatsApp
      </button>
      <p className="mt-3 text-center text-xs text-muted">
        Ao enviar, seus dados são organizados em uma mensagem e abertos no
        WhatsApp da MC Locações e Serviços. Nenhuma informação é armazenada
        neste site.
      </p>
    </form>
  );
}
