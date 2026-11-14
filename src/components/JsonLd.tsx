import { jsonLdSeguro } from "@/lib/seo";

/** Dados estruturados (schema.org) em <script type="application/ld+json">. */
export function JsonLd({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLdSeguro(data) }} />;
}
