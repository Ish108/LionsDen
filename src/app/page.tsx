import HomeClient from "@/components/HomeClient";
import { buildHomeGraphSchema } from "@/lib/seo-schema";

export default function HomePage() {
  const jsonLd = buildHomeGraphSchema();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <HomeClient />
    </>
  );
}
