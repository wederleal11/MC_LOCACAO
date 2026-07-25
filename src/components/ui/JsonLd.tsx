/**
 * Injeta um bloco de dados estruturados (JSON-LD) na página.
 * Renderizado no servidor — não requer JavaScript no cliente.
 */
export function JsonLd({ data }: { data: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify de dados controlados internamente (sem entrada do usuário)
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
