"use client";

import { useState, useEffect } from "react";
import Link from "next/link";

export default function ReadMockPage() {
  const [sceneIndex, setSceneIndex] = useState(0);

  const scenes = [
    {
      id: "normal",
      bgClass: "bg-neutral-100",
      textClass: "text-neutral-800",
      fontClass: "font-serif",
      music: "Música Suave",
      text: "A jornada começou em um campo aberto. O sol brilhava intensamente e a brisa era leve. Sentia uma paz profunda enquanto caminhava em direção ao desconhecido.",
    },
    {
      id: "cave",
      bgClass: "bg-stone-900",
      textClass: "text-stone-300",
      fontClass: "font-mono tracking-wide",
      music: "Sombras, Ecos, Goteiras",
      text: "Ao entrar na caverna, a luz desapareceu quase por completo. A poeira dançava no último feixe de luz que entrava. O ar estava pesado e as paredes pareciam sussurrar segredos antigos.",
    },
    {
      id: "tension",
      bgClass: "bg-red-950",
      textClass: "text-red-100",
      fontClass: "font-sans font-bold",
      music: "Batimentos rápidos, Frequência Tensa",
      text: "Um som metálico cortou o silêncio. Passos se aproximavam rapidamente. O coração disparou, e cada respiração parecia ensurdecedora no ambiente antes tranquilo.",
    },
    {
      id: "romance",
      bgClass: "bg-rose-50",
      textClass: "text-rose-900",
      fontClass: "font-serif italic",
      music: "Piano suave, Frequências Theta",
      text: "Nossos olhares se encontraram. Havia uma suavidade no ar, um calor reconfortante que desfazia toda a tensão anterior. O mundo parecia ter parado apenas para nós dois.",
    }
  ];

  const currentScene = scenes[sceneIndex];

  return (
    <div className={`min-h-screen transition-all duration-1000 ease-in-out ${currentScene.bgClass} flex flex-col items-center py-24 px-8`}>
      <div className="max-w-3xl w-full">
        <div className="flex justify-between items-center mb-16">
          <Link href="/reader" className={`${currentScene.textClass} opacity-50 hover:opacity-100 transition-opacity`}>
            &larr; Voltar para a Estante
          </Link>
          <div className={`px-4 py-2 rounded-full border ${currentScene.textClass} border-current opacity-60 text-sm flex items-center gap-2`}>
            <span className="animate-pulse">♪</span> Maestro IA: {currentScene.music}
          </div>
        </div>

        <div className={`text-2xl md:text-3xl leading-relaxed md:leading-loose ${currentScene.textClass} ${currentScene.fontClass} transition-all duration-1000 min-h-[40vh]`}>
          <p>{currentScene.text}</p>
        </div>

        <div className="flex justify-center gap-4 mt-24">
          <button
            onClick={() => setSceneIndex((prev) => Math.max(0, prev - 1))}
            disabled={sceneIndex === 0}
            className={`px-6 py-3 rounded border ${currentScene.textClass} border-current opacity-40 hover:opacity-100 disabled:opacity-10 transition-opacity`}
          >
            Trecho Anterior
          </button>
          <button
            onClick={() => setSceneIndex((prev) => Math.min(scenes.length - 1, prev + 1))}
            disabled={sceneIndex === scenes.length - 1}
            className={`px-6 py-3 rounded border ${currentScene.textClass} border-current opacity-40 hover:opacity-100 disabled:opacity-10 transition-opacity`}
          >
            Próximo Trecho
          </button>
        </div>

        <p className={`text-center mt-12 text-sm ${currentScene.textClass} opacity-30`}>
          Modo Neuro Flow: Ativado (Ondas Alpha)
        </p>
      </div>
    </div>
  );
}
