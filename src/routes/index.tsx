import { createFileRoute } from "@tanstack/react-router";
import { LandingPage } from "@/components/LandingPage";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Exercício em Casa - Assine agora" },
      {
        name: "description",
        content:
          "Seque a pochete e defina cintura em até 30 dias treinando em casa. Apenas 20 minutos por dia com mais de 250 treinos em vídeo.",
      },
      { property: "og:title", content: "Exercício em Casa - Assine agora" },
      {
        property: "og:description",
        content:
          "Seque a pochete e defina cintura em até 30 dias treinando em casa. Apenas 20 minutos por dia com mais de 250 treinos em vídeo.",
      },
    ],
  }),
  component: LandingPage,
});
