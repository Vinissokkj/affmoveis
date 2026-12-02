"use client";

import Image from "next/image";
import Link from "next/link";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useMotionValueEvent,
  useScroll,
  useSpring,
  useTransform,
  type MotionStyle,
  type MotionValue,
} from "motion/react";
import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import type { homeEditorial } from "@/content/home";

type Sequencia = typeof homeEditorial.sequencia;

/** Fração do passo em que o produto fica parado antes de começar a trocar. */
const PAUSA = 0.2;

const limitar = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));

/** Posição de um produto na troca: 0 = parado em cena, -1 = ainda abaixo/à direita, +1 = já saiu pela esquerda. */
function posicao(distancia: number) {
  const m = limitar((Math.abs(distancia) - PAUSA) / (1 - 2 * PAUSA), 0, 1);
  return distancia < 0 ? -m : m;
}

/** Blur máximo da troca: menor no celular para manter 60fps. Só é lido no cliente, durante a rolagem. */
let telaPequena: boolean | undefined;
function blurMax() {
  telaPequena ??= window.matchMedia("(max-width: 1023px)").matches;
  return telaPequena ? 4 : 8;
}
const blur = (v: number, fator = 1) => {
  const a = Math.abs(v);
  return a < 0.01 || a > 0.999 ? "none" : `blur(${(a * blurMax() * fator).toFixed(2)}px)`;
};

type Props = {
  x: MotionValue<number>;
  inicio: number;
  fim: number;
  children: string;
};

/** Letra ou palavra do rótulo: aparece (sobe + opacity) conforme o produto "pousa". */
function Unidade({ x, inicio, fim, children }: Props) {
  const s = useTransform(x, (v) => limitar((1 - Math.abs(v) - inicio) / (fim - inicio), 0, 1));
  const y = useTransform(s, [0, 1], ["0.7em", "0em"]);
  return (
    <motion.span className="seq-fx inline-block" style={{ opacity: s, y }}>
      {children}
    </motion.span>
  );
}

type ItemProps = {
  item: Sequencia["itens"][number];
  i: number;
  ts: MotionValue<number>;
  mx: MotionValue<number>;
  my: MotionValue<number>;
  flutua: MotionValue<number>;
  ver: string;
};

function Item({ item, i, ts, mx, my, flutua, ver }: ItemProps) {
  const x = useTransform(ts, (v) => posicao(v - i));

  const opacity = useTransform(x, [-1, -0.5, 0, 0.5, 1], [0, 1, 1, 1, 0]);
  const visibility = useTransform(opacity, (o) => (o > 0.01 ? "visible" : "hidden"));
  const pointerEvents = useTransform(opacity, (o) => (o > 0.5 ? "auto" : "none"));

  // Entra de baixo/direita girando; sai pela esquerda girando no sentido oposto.
  const tx = useTransform(x, [-1, 0, 1], ["26%", "0%", "-26%"]);
  const ty = useTransform(x, [-1, -0.12, 0, 1], ["16%", "-1.5%", "0%", "-7%"]);
  const rotateZ = useTransform(x, [-1, 0, 1], [9, 0, -10]);
  const rotarBase = useTransform(x, [-1, 0, 1], [-12, 0, 12]);
  const rotateY = useTransform([rotarBase, mx], ([a, b]: number[]) => a + b * 8);
  const rotateX = useTransform(my, (v) => v * -6);
  const scale = useTransform(x, [-1, 0, 1], [0.85, 1, 0.85]);
  const filter = useTransform(x, (v) => blur(v));

  // Flutuação idle: só o produto em cena sobe e desce.
  const flutuar = useTransform([flutua, x], ([f, v]: number[]) => (f - 0.5) * 12 * (1 - Math.min(1, Math.abs(v) * 4)));

  // Sombra no chão: encolhe, desfoca e acompanha a flutuação.
  const sombraEscala = useTransform([x, flutua], ([v, f]: number[]) => (1 - 0.45 * Math.abs(v)) * (1.04 - f * 0.08));
  const sombraOpacidade = useTransform(x, [-1, -0.4, 0, 0.4, 1], [0, 1, 1, 1, 0]);
  const sombraFiltro = useTransform(x, (v) => `blur(${(14 + Math.abs(v) * 12).toFixed(1)}px)`);

  const palavras = item.nome.split(" ");
  const letras = Array.from(item.codigo.replace(" ", " "));

  return (
    <motion.div
      data-i={i}
      style={{ "--ar": item.largura / item.altura, opacity, visibility, pointerEvents } as MotionStyle}
      className="seq-item seq-fx z-10"
    >
      <motion.div
        className="seq-slide seq-fx brand-hero-slide"
        style={{ x: tx, y: ty, rotateZ, rotateY, rotateX, scale, filter, transformPerspective: 1100 }}
      >
        <motion.span
          aria-hidden="true"
          className="seq-fx brand-hero-floor"
          style={{ scaleX: sombraEscala, opacity: sombraOpacidade, filter: sombraFiltro }}
        />
        <motion.div className="seq-fx absolute inset-0" style={{ y: flutuar }}>
          <Image
            src={item.src}
            alt={item.alt}
            fill
            preload={i === 0}
            loading={i === 0 ? undefined : "lazy"}
            sizes="(min-width: 1024px) 56vw, 90vw"
            className="object-contain object-bottom"
          />
        </motion.div>
      </motion.div>
      <Link
        href={item.href}
        aria-label={`${ver} ${item.codigo}: ${item.nome}`}
        className="brand-hero-tag relative mt-md"
      >
        <span aria-hidden="true">
          <strong>
            {letras.map((l, k) => (
              <Unidade key={k} x={x} inicio={0.12 + (0.3 * k) / letras.length} fim={0.4 + (0.3 * k) / letras.length}>
                {l}
              </Unidade>
            ))}
          </strong>{" "}
          ·{" "}
          {palavras.map((p, k) => (
            <span key={k}>
              <Unidade x={x} inicio={0.3 + (0.45 * k) / palavras.length} fim={0.52 + (0.45 * k) / palavras.length}>
                {p}
              </Unidade>
              {k < palavras.length - 1 ? " " : ""}
            </span>
          ))}
        </span>
      </Link>
    </motion.div>
  );
}

/** Camada de fundo de um produto: aparece por cima da anterior conforme a rolagem chega nele. */
function Fundo({ ts, i }: { ts: MotionValue<number>; i: number }) {
  const opacity = useTransform(ts, (v) => limitar(v - (i - 1), 0, 1));
  return <motion.div className={`seq-fx seq-bg seq-bg--${i}`} style={{ opacity }} />;
}

function Barra({ ts, i }: { ts: MotionValue<number>; i: number }) {
  const scaleX = useTransform(ts, (v) => (i === 0 ? 1 : limitar(v - (i - 1), 0, 1)));
  return (
    <span className="relative block h-1 w-6 overflow-hidden rounded-full bg-brand-deep/25">
      <motion.span className="absolute inset-0 origin-left rounded-full bg-action" style={{ scaleX }} />
    </span>
  );
}

/**
 * Abertura da Home: um palco que fica fixo (sticky) sob o header enquanto a página rola, e o produto
 * troca a cada trecho de rolagem (AFF 03, AFF 18, AFF 05, AFF 08). Ao fim da sequência o palco "solta".
 *
 * O progresso da rolagem (useScroll) vira um valor 0..n-1 suavizado por spring; cada produto, fundo, sombra,
 * rótulo e barra derivam dele com MotionValues (sem re-render). Só transform, opacity e filter são animados.
 * Com prefers-reduced-motion: reduce, o CSS empilha os produtos estáticos e anula os estilos de movimento (.seq-fx).
 * O primeiro produto (LCP) nasce visível, sem blur nem opacity, e a imagem dele tem preload.
 */
export function ProductSequence({ textos }: { textos: Sequencia }) {
  const { itens, ver, rolar, titulo } = textos;
  const ultimo = itens.length - 1;
  const raizRef = useRef<HTMLElement>(null);
  const [ativo, setAtivo] = useState(0);

  const { scrollYProgress } = useScroll({ target: raizRef, offset: ["start start", "end end"] });
  const bruto = useTransform(scrollYProgress, (v) => v * ultimo);
  const ts = useSpring(bruto, { stiffness: 170, damping: 24, mass: 0.5, restDelta: 0.0005 });

  useMotionValueEvent(ts, "change", (v) => {
    const proximo = limitar(Math.round(v), 0, ultimo);
    setAtivo((atual) => (atual === proximo ? atual : proximo));
  });

  // Tilt 3D com o mouse (só ponteiro fino), suavizado por spring.
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const mx = useSpring(mouseX, { stiffness: 90, damping: 16, mass: 0.6 });
  const my = useSpring(mouseY, { stiffness: 90, damping: 16, mass: 0.6 });
  const aoMover = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const r = e.currentTarget.getBoundingClientRect();
    mouseX.set(((e.clientX - r.left) / r.width) * 2 - 1);
    mouseY.set(((e.clientY - r.top) / r.height) * 2 - 1);
  };
  const aoSair = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  // Flutuação idle em loop (0..1..0).
  const flutua = useMotionValue(0.5);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const controle = animate(flutua, [0, 1], {
      duration: 3.2,
      ease: "easeInOut",
      repeat: Infinity,
      repeatType: "mirror",
    });
    return () => controle.stop();
  }, [flutua]);

  // Elementos decorativos em camadas diferentes (parallax).
  const laminaAy = useTransform(ts, [0, ultimo], ["8%", "-34%"]);
  const laminaBy = useTransform(ts, [0, ultimo], ["0%", "-18%"]);
  const aroY = useTransform(ts, [0, ultimo], ["0%", "26%"]);
  const laminaAx = useTransform(mx, (v) => v * -22);
  const laminaBx = useTransform(mx, (v) => v * -10);
  const aroX = useTransform(mx, (v) => v * 14);
  const dica = useTransform(ts, (v) => limitar(1 - v * 6, 0, 1));

  const numero = (n: number) => String(n).padStart(2, "0");

  return (
    <section
      ref={raizRef}
      id="hero"
      data-tone="dark"
      aria-labelledby="sequencia-titulo"
      style={{ "--seq-n": itens.length } as CSSProperties}
      className="seq relative text-primary"
    >
      <div className="seq-stage brand-hero" onPointerMove={aoMover} onPointerLeave={aoSair}>
        <h2 id="sequencia-titulo" className="sr-only">
          {titulo}
        </h2>

        {/* Fundo: degradê radial que muda de cor por produto e formas da marca com parallax */}
        <div aria-hidden="true" className="seq-deco pointer-events-none absolute inset-0">
          {itens.slice(1).map((item, k) => (
            <Fundo key={item.codigo} ts={ts} i={k + 1} />
          ))}
          <motion.div className="seq-fx seq-ring" style={{ y: aroY, x: aroX }} />
          <motion.div className="seq-fx seq-blade seq-blade--b" style={{ y: laminaBy, x: laminaBx }} />
          <motion.div className="seq-fx seq-blade seq-blade--a" style={{ y: laminaAy, x: laminaAx }} />
        </div>

        {itens.map((item, i) => (
          <Item key={item.codigo} item={item} i={i} ts={ts} mx={mx} my={my} flutua={flutua} ver={ver} />
        ))}

        {/* Progresso e dica de rolagem (somem com movimento reduzido) */}
        <div
          aria-hidden="true"
          className="seq-ui pointer-events-none absolute inset-x-0 bottom-0 z-20 flex items-end justify-between px-md pb-md lg:px-xl"
        >
          <motion.div
            style={{ opacity: dica }}
            className="flex flex-col items-center gap-xs text-xs font-semibold uppercase tracking-[0.06em] text-brand-deep"
          >
            <span>{rolar}</span>
            <span className="hm-cue-line" />
          </motion.div>
          <div className="flex items-center gap-sm text-xs font-semibold tabular-nums text-brand-deep">
            <span className="flex gap-1">
              {itens.map((item, i) => (
                <Barra key={item.codigo} ts={ts} i={i} />
              ))}
            </span>
            <span className="relative inline-flex overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false}>
                <motion.span
                  key={ativo}
                  initial={{ y: "70%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-70%", opacity: 0 }}
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                >
                  {numero(ativo + 1)}
                </motion.span>
              </AnimatePresence>
              <span>&nbsp;/ {numero(itens.length)}</span>
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
