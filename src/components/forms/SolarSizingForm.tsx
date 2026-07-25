"use client";

import { useState, type FormEvent } from "react";
import { Sun } from "lucide-react";
import { Field, Label, TextInput, TextArea } from "./fields";
import { whatsappUrl } from "@/lib/whatsapp";

/**
 * Formulário de pré-orçamento para bombeamento solar.
 * Reúne os dados de dimensionamento e abre o WhatsApp com tudo organizado.
 */
export function SolarSizingForm() {
  const [submitting, setSubmitting] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setSubmitting(true);

    const data = new FormData(event.currentTarget);
    const get = (name: string) => (data.get(name) as string)?.trim() ?? "";

    const lines = [
      "Olá! Gostaria de avaliar um sistema de bombeamento solar. Segue o pré-dimensionamento:",
      "",
      `*Nome:* ${get("nome")}`,
      `*Telefone:* ${get("telefone")}`,
      `*Cidade:* ${get("cidade")}`,
      `*Profundidade do poço:* ${get("profundidade")}`,
      `*Distância até o ponto de uso:* ${get("distancia")}`,
      `*Altura do reservatório:* ${get("altura")}`,
      `*Vazão desejada:* ${get("vazao")}`,
      `*Horas de operação por dia:* ${get("horas")}`,
      `*Local da instalação:* ${get("local")}`,
    ];

    const obs = get("observacoes");
    if (obs) lines.push(`*Observações:* ${obs}`);

    window.open(
      whatsappUrl(lines.join("\n")),
      "_blank",
      "noopener,noreferrer",
    );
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
          <Label htmlFor="s-nome" required>
            Nome
          </Label>
          <TextInput id="s-nome" name="nome" autoComplete="name" required placeholder="Seu nome" />
        </Field>
        <Field>
          <Label htmlFor="s-telefone" required>
            Telefone
          </Label>
          <TextInput id="s-telefone" name="telefone" type="tel" autoComplete="tel" required placeholder="(34) 9 0000-0000" />
        </Field>
        <Field className="sm:col-span-2">
          <Label htmlFor="s-cidade" required>
            Cidade / propriedade
          </Label>
          <TextInput id="s-cidade" name="cidade" required placeholder="Cidade e nome da propriedade" />
        </Field>

        <Field>
          <Label htmlFor="s-profundidade">Profundidade do poço</Label>
          <TextInput id="s-profundidade" name="profundidade" placeholder="Ex.: 60 metros" />
        </Field>
        <Field>
          <Label htmlFor="s-distancia">Distância até o ponto de uso</Label>
          <TextInput id="s-distancia" name="distancia" placeholder="Ex.: 200 metros" />
        </Field>
        <Field>
          <Label htmlFor="s-altura">Altura do reservatório</Label>
          <TextInput id="s-altura" name="altura" placeholder="Ex.: 10 metros" />
        </Field>
        <Field>
          <Label htmlFor="s-vazao">Vazão desejada</Label>
          <TextInput id="s-vazao" name="vazao" placeholder="Ex.: 5.000 litros/dia" />
        </Field>
        <Field>
          <Label htmlFor="s-horas">Horas de operação por dia</Label>
          <TextInput id="s-horas" name="horas" placeholder="Ex.: 6 horas" />
        </Field>
        <Field>
          <Label htmlFor="s-local">Local da instalação</Label>
          <TextInput id="s-local" name="local" placeholder="Ex.: zona rural, sol pleno" />
        </Field>

        <Field className="sm:col-span-2">
          <Label htmlFor="s-observacoes">Observações (opcional)</Label>
          <TextArea id="s-observacoes" name="observacoes" placeholder="Qualquer detalhe que ajude na avaliação" />
        </Field>
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-solar px-6 py-3.5 text-base font-semibold text-navy transition-colors hover:bg-solar-600 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-navy disabled:opacity-60"
      >
        <Sun className="size-5" aria-hidden />
        Enviar pré-orçamento pelo WhatsApp
      </button>
      <p className="mt-3 text-center text-xs text-muted">
        O dimensionamento final depende da avaliação técnica das condições do
        local. Nenhuma informação é armazenada neste site.
      </p>
    </form>
  );
}
