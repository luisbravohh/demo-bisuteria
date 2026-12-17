"use client";

import React, { useState, useEffect, useRef } from "react";
import { ArrowUpRight, X, MessageSquare, FileText } from "lucide-react";

interface Producto {
  id: string;
  categoria: string;
  nombre: string;
  precio: string;
  material: string;
  descripcion: string;
  imagen: string;
  disponible: boolean;
}

const NOMBRE_TIENDA = "AURA";
const WHATSAPP_NUMERO = "584241545500";
const DRIVE_PDF_CATALOGO_URL =
  "https://drive.google.com/file/d/1Ho1XhTyt6P2MHUZy9q9DF716zqqPhkK4/view?usp=drive_link";

const PRODUCTOS_DEMO: Producto[] = [
  {
    id: "1",
    categoria: "Collares",
    nombre: "Choker Perlas de Río & Oro Laminado",
    precio: "$18",
    material: "Acero 316L / Perla natural",
    descripcion: "Diseño delicado resistente al agua, ideal para uso diario o eventos.",
    imagen: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=700&q=80",
    disponible: true,
  },
  {
    id: "2",
    categoria: "Zarcillos",
    nombre: "Argollas Orgánicas Baño 18k",
    precio: "$14",
    material: "Bronce con baño de oro 18k",
    descripcion: "Livianas, hipoalergénicas y con cierre seguro a presión.",
    imagen: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=700&q=80",
    disponible: true,
  },
  {
    id: "3",
    categoria: "Pulseras",
    nombre: "Set Trío Esencia",
    precio: "$22",
    material: "Acero quirúrgico dorado",
    descripcion: "Tres pulseras ajustables que puedes usar juntas o por separado.",
    imagen: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=700&q=80",
    disponible: true,
  },
  {
    id: "4",
    categoria: "Anillos",
    nombre: "Anillo Cuarzo Rosa",
    precio: "$15",
    material: "Piedra natural y acero dorado",
    descripcion: "Talla adaptable con piedra natural pulida a mano.",
    imagen: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=700&q=80",
    disponible: true,
  },
  {
    id: "5",
    categoria: "Collares",
    nombre: "Cadena Eslabón Fino & Sol",
    precio: "$16",
    material: "Acero inoxidable 316L",
    descripcion: "No se oscurece con el sudor ni el perfume. Largo 45 cm + extensión.",
    imagen: "https://images.unsplash.com/photo-1515562141207-7a88fb7ce338?w=700&q=80",
    disponible: true,
  },
  {
    id: "6",
    categoria: "Sets",
    nombre: "Box Regalo Edición Especial",
    precio: "$35",
    material: "Collar + Zarcillos + Caja",
    descripcion: "Incluye empaque listo para obsequiar y tarjeta personalizada.",
    imagen: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=700&q=80",
    disponible: false,
  },
];

function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  const [visible, setVisible] = useState(false);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      style={{
        transitionDelay: `${delay}ms`,
        transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
      }}
      className={`transition-all duration-700 ${
        visible ? "translate-y-0 opacity-100" : "translate-y-6 opacity-0"
      } ${className}`}
    >
      {children}
    </div>
  );
}

export default function BisuteriaLandingPage() {
  const [productos, setProductos] = useState<Producto[]>(PRODUCTOS_DEMO);
  const [categoriaActiva, setCategoriaActiva] = useState<string>("Todos");
  const [productoDetalle, setProductoDetalle] = useState<Producto | null>(null);
  const [heroReady, setHeroReady] = useState(false);

  useEffect(() => {
    const id = requestAnimationFrame(() => setHeroReady(true));
    return () => cancelAnimationFrame(id);
  }, []);

  useEffect(() => {
    fetch("/api/catalogo")
      .then((res) => res.json())
      .then((data) => {
        if (!data.csv) return;
        const filas = data.csv.split(/\r?\n/).slice(1);
        const cargados: Producto[] = filas
          .filter((fila: string) => fila.trim() !== "")
          .map((fila: string, idx: number) => {
            const cols = fila.split(/,(?=(?:(?:[^"]*"){2})*[^"]*$)/).map((c) =>
              c.replace(/^"|"$/g, "").trim()
            );
            const [categoria, nombre, precio, material, descripcion, imagen, disp] = cols;
            return {
              id: String(idx + 1),
              categoria: categoria || "Colección",
              nombre: nombre || "Pieza sin nombre",
              precio: precio || "$0",
              material: material || "Acero inoxidable",
              descripcion: descripcion || "",
              imagen: imagen || PRODUCTOS_DEMO[0].imagen,
              disponible: (disp || "SI").toUpperCase() !== "NO",
            };
          });
        if (cargados.length > 0) setProductos(cargados);
      })
      .catch((err) => console.error("Error leyendo catálogo:", err));
  }, []);

  const categorias = [
    "Todos",
    ...Array.from(new Set(productos.map((p) => p.categoria))),
  ];

  const productosFiltrados =
    categoriaActiva === "Todos"
      ? productos
      : productos.filter((p) => p.categoria === categoriaActiva);

  const linkWhatsAppProducto = (prod: Producto) => {
    const mensaje = `Hola ${NOMBRE_TIENDA}, me interesa la pieza *${prod.nombre}* (${prod.precio}). ¿Tienen disponibilidad y cómo es el envío?`;
    return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
  };

  const linkWhatsAppGeneral = () => {
    const mensaje = `Hola ${NOMBRE_TIENDA}, vi su catálogo web y quisiera hacer una consulta.`;
    return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
  };

  return (
    <div className="min-h-screen overflow-x-clip bg-[#F6F3EE] text-[#161513] antialiased selection:bg-[#8C6239] selection:text-[#F6F3EE]">
      {/* Keyframes locales para anillos orbitales y marquee */}
      <style>{`
        @keyframes aura-spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes aura-spin-reverse {
          from { transform: rotate(360deg); }
          to { transform: rotate(0deg); }
        }
        @keyframes aura-marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-orbit-slow {
          animation: aura-spin-slow 28s linear infinite;
        }
        .animate-orbit-reverse {
          animation: aura-spin-reverse 20s linear infinite;
        }
        .animate-marquee {
          animation: aura-marquee 26s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }
        .no-scrollbar::-webkit-scrollbar {
          display: none;
        }
        .no-scrollbar {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>

      {/* Navbar */}
      <header className="sticky top-0 z-40 border-b border-black/10 bg-[#F6F3EE]/90 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
          <a href="#" className="flex items-baseline gap-1.5">
            <span className="font-serif text-xl font-medium tracking-[0.22em] text-[#161513]">
              {NOMBRE_TIENDA}
            </span>
            <span className="hidden text-[10px] uppercase tracking-[0.2em] text-[#8C6239] sm:inline">
              Bisutería
            </span>
          </a>

          <nav className="hidden items-center gap-8 text-xs uppercase tracking-[0.16em] text-stone-600 md:flex">
            <a href="#catalogo" className="transition hover:text-[#161513]">
              Catálogo
            </a>
            <a href="#materiales" className="transition hover:text-[#161513]">
              Materiales
            </a>
            <a href="#envios" className="transition hover:text-[#161513]">
              Envíos
            </a>
          </nav>

          <a
            href={linkWhatsAppGeneral()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-full bg-[#161513] px-4 py-2 text-xs font-medium text-[#F6F3EE] transition hover:bg-[#8C6239]"
          >
            <MessageSquare className="h-3.5 w-3.5" />
            <span>WhatsApp</span>
          </a>
        </div>
      </header>

      {/* Hero con anillos orbitales (Hyper Frames) */}
      <section className="relative mx-auto max-w-6xl px-4 pb-16 pt-10 sm:px-6 md:pb-24 md:pt-16">
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
          <div className="order-2 lg:order-1 lg:col-span-6">
            <p
              style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
              className={`text-[11px] font-medium uppercase tracking-[0.24em] text-[#8C6239] transition-all duration-700 ${
                heroReady ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0"
              }`}
            >
              Caracas · Envíos a toda Venezuela
            </p>
            <h1
              style={{
                transitionDelay: "90ms",
                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className={`mt-4 font-serif text-4xl font-normal leading-[1.06] tracking-tight text-[#161513] transition-all duration-700 sm:text-5xl lg:text-6xl ${
                heroReady ? "translate-y-0 opacity-100" : "translate-y-5 opacity-0"
              }`}
            >
              Acero 316L y perlas naturales hechas para el uso diario.
            </h1>
            <p
              style={{
                transitionDelay: "180ms",
                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className={`mt-5 max-w-lg text-sm leading-relaxed text-stone-600 transition-all duration-700 sm:text-base ${
                heroReady ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
            >
              Piezas livianas con baño de oro 18k que no pierden el brillo con el
              agua ni el perfume. Consulta disponibilidad real y pide directo sin
              esperas.
            </p>

            <div
              style={{
                transitionDelay: "260ms",
                transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)",
              }}
              className={`mt-8 flex flex-wrap items-center gap-3 transition-all duration-700 ${
                heroReady ? "translate-y-0 opacity-100" : "translate-y-4 opacity-0"
              }`}
            >
              <a
                href="#catalogo"
                className="group inline-flex items-center gap-2 rounded-full bg-[#161513] px-6 py-3 text-xs font-medium uppercase tracking-[0.12em] text-[#F6F3EE] transition hover:bg-[#8C6239]"
              >
                Ver catálogo
                <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </a>
              <a
                href={DRIVE_PDF_CATALOGO_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-black/15 px-5 py-3 text-xs font-medium uppercase tracking-[0.12em] text-[#161513] transition hover:border-[#161513]"
              >
                <FileText className="h-3.5 w-3.5" />
                Lista PDF
              </a>
            </div>
          </div>

          {/* Marco orbital animado */}
          <div className="order-1 flex justify-center lg:order-2 lg:col-span-6">
            <div className="relative flex h-[320px] w-[320px] items-center justify-center sm:h-[420px] sm:w-[420px]">
              {/* Anillo exterior fino */}
              <svg
                className="animate-orbit-slow pointer-events-none absolute inset-0 h-full w-full text-[#8C6239]/40"
                viewBox="0 0 400 400"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="192"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="6 10"
                />
                <circle cx="200" cy="8" r="3.5" fill="currentColor" />
              </svg>

              {/* Anillo interior en contrarrotación */}
              <svg
                className="animate-orbit-reverse pointer-events-none absolute inset-6 h-[calc(100%-3rem)] w-[calc(100%-3rem)] text-[#161513]/25"
                viewBox="0 0 400 400"
              >
                <circle
                  cx="200"
                  cy="200"
                  r="190"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="120 40 20 40"
                />
                <circle cx="390" cy="200" r="3" fill="#8C6239" />
              </svg>

              {/* Imagen circular */}
              <div
                style={{ transitionTimingFunction: "cubic-bezier(0.22, 1, 0.36, 1)" }}
                className={`relative h-[220px] w-[220px] overflow-hidden rounded-full border border-black/10 bg-stone-200 transition-all duration-1000 sm:h-[290px] sm:w-[290px] ${
                  heroReady ? "scale-100 opacity-100" : "scale-90 opacity-0"
                }`}
              >
                <img
                  src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=900&q=80"
                  alt="Colección de bisutería artesanal"
                  className="h-full w-full object-cover transition-transform duration-700 hover:scale-110"
                />
              </div>

              {/* Etiqueta orbital fija */}
              <div className="absolute -bottom-1 right-4 rounded-full border border-black/10 bg-[#F6F3EE] px-4 py-1.5 text-[11px] font-medium text-stone-700 shadow-sm sm:bottom-4 sm:right-2">
                Pago Móvil · Zelle · Binance
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Banda editorial continua */}
      <section
        id="materiales"
        className="overflow-hidden border-y border-black/10 bg-[#161513] py-3.5 text-[#F6F3EE]"
      >
        <div className="animate-marquee flex w-max gap-10 whitespace-nowrap text-[11px] uppercase tracking-[0.22em]">
          {[
            "Acero Inoxidable 316L",
            "Baño de Oro 18k",
            "Hipoalergénico",
            "Delivery el mismo día en Caracas",
            "Envíos por Zoom y MRW",
            "Empaque listo para regalo",
            "Acero Inoxidable 316L",
            "Baño de Oro 18k",
            "Hipoalergénico",
            "Delivery el mismo día en Caracas",
            "Envíos por Zoom y MRW",
            "Empaque listo para regalo",
          ].map((item, i) => (
            <span key={i} className="inline-flex items-center gap-10">
              <span>{item}</span>
              <span className="h-1 w-1 rounded-full bg-[#8C6239]" />
            </span>
          ))}
        </div>
      </section>

      {/* Catálogo (2 columnas compactas en móvil, 3 en desktop) */}
      <section id="catalogo" className="mx-auto max-w-6xl px-4 py-16 sm:px-6 md:py-20">
        <Reveal className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[11px] uppercase tracking-[0.22em] text-[#8C6239]">
              Stock actualizado
            </p>
            <h2 className="mt-1 font-serif text-3xl font-normal text-[#161513] sm:text-4xl">
              Piezas disponibles
            </h2>
          </div>

          <a
            href={DRIVE_PDF_CATALOGO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs font-medium uppercase tracking-[0.14em] text-stone-700 underline decoration-stone-400 underline-offset-4 transition hover:text-[#161513]"
          >
            Descargar catálogo PDF
            <ArrowUpRight className="h-3.5 w-3.5" />
          </a>
        </Reveal>

        {/* Filtros deslizables en móvil */}
        <div className="no-scrollbar -mx-4 mt-8 flex gap-2 overflow-x-auto px-4 pb-2 sm:mx-0 sm:flex-wrap sm:px-0">
          {categorias.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoriaActiva(cat)}
              className={`shrink-0 cursor-pointer rounded-full px-4 py-2 text-xs font-medium tracking-wide transition ${
                categoriaActiva === cat
                  ? "bg-[#161513] text-[#F6F3EE]"
                  : "border border-black/15 bg-transparent text-stone-700 hover:border-[#161513]"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grilla editorial */}
        <div className="mt-8 grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 lg:grid-cols-3 lg:gap-y-12">
          {productosFiltrados.map((prod, idx) => (
            <Reveal key={prod.id} delay={idx * 50}>
              <article className="group flex h-full flex-col justify-between">
                <div>
                  <button
                    type="button"
                    onClick={() => setProductoDetalle(prod)}
                    className="relative block aspect-[4/5] w-full cursor-pointer overflow-hidden bg-stone-200 text-left"
                  >
                    <img
                      src={prod.imagen}
                      alt={prod.nombre}
                      className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105 ${
                        !prod.disponible ? "opacity-65 grayscale-[40%]" : ""
                      }`}
                    />
                    {!prod.disponible && (
                      <span className="absolute left-2.5 top-2.5 bg-[#161513] px-2.5 py-1 text-[10px] uppercase tracking-[0.14em] text-[#F6F3EE]">
                        Agotado
                      </span>
                    )}
                    <span className="absolute inset-x-0 bottom-0 translate-y-full bg-[#161513]/85 py-2 text-center text-[10px] uppercase tracking-[0.18em] text-[#F6F3EE] transition-transform duration-300 group-hover:translate-y-0">
                      Ver detalle
                    </span>
                  </button>

                  <div className="mt-3">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-xs font-medium leading-snug text-[#161513] sm:text-sm">
                        {prod.nombre}
                      </h3>
                      <span className="shrink-0 text-xs font-semibold tabular-nums text-[#161513] sm:text-sm">
                        {prod.precio}
                      </span>
                    </div>
                    <p className="mt-0.5 text-[11px] text-stone-500">
                      {prod.material}
                    </p>
                  </div>
                </div>

                <div className="mt-3">
                  {prod.disponible ? (
                    <a
                      href={linkWhatsAppProducto(prod)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex w-full items-center justify-center gap-1.5 border border-black/15 py-2 text-[11px] font-medium uppercase tracking-[0.12em] text-[#161513] transition hover:border-[#161513] hover:bg-[#161513] hover:text-[#F6F3EE]"
                    >
                      Pedir ahora
                    </a>
                  ) : (
                    <button
                      disabled
                      className="w-full cursor-not-allowed border border-black/5 bg-stone-200/70 py-2 text-[11px] font-medium uppercase tracking-[0.12em] text-stone-500"
                    >
                      Agotado
                    </button>
                  )}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Envíos y pedidos al mayor */}
      <section id="envios" className="border-t border-black/10 py-16 sm:py-20">
        <Reveal className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <p className="text-[11px] uppercase tracking-[0.24em] text-[#8C6239]">
            Al mayor y personalizados
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal text-[#161513] sm:text-4xl">
            ¿Buscas combinar un set o comprar para revender?
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-relaxed text-stone-600">
            Atendemos pedidos especiales para obsequios y precios al mayor desde 6
            piezas. Escríbenos y te enviamos disponibilidad inmediata.
          </p>
          <a
            href={linkWhatsAppGeneral()}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#161513] px-7 py-3.5 text-xs font-medium uppercase tracking-[0.14em] text-[#F6F3EE] transition hover:bg-[#8C6239]"
          >
            Escribir por WhatsApp
            <ArrowUpRight className="h-4 w-4" />
          </a>
        </Reveal>
      </section>

      <footer className="border-t border-black/10 py-8">
        <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 text-xs text-stone-500 sm:flex-row sm:px-6">
          <p>© 2026 {NOMBRE_TIENDA} Bisutería. Caracas, Venezuela.</p>
          <p>
            Sitio demo por{" "}
            <span className="font-medium text-stone-800">PhotonCoding</span>
          </p>
        </div>
      </footer>

      {/* Modal de vista rápida */}
      <div
        className={`fixed inset-0 z-50 flex items-center justify-center p-4 transition-all duration-300 ${
          productoDetalle
            ? "pointer-events-auto bg-black/60 opacity-100 backdrop-blur-sm"
            : "pointer-events-none bg-black/0 opacity-0 backdrop-blur-none"
        }`}
        role="dialog"
        aria-modal="true"
        onClick={(e) => {
          if (e.target === e.currentTarget) setProductoDetalle(null);
        }}
      >
        {productoDetalle && (
          <div className="relative grid w-full max-w-xl grid-cols-1 overflow-hidden bg-[#F6F3EE] sm:grid-cols-2">
            <button
              onClick={() => setProductoDetalle(null)}
              aria-label="Cerrar detalle"
              className="absolute right-3 top-3 z-10 cursor-pointer rounded-full bg-[#F6F3EE]/90 p-1.5 text-[#161513] transition hover:bg-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="aspect-square bg-stone-200 sm:aspect-auto">
              <img
                src={productoDetalle.imagen}
                alt={productoDetalle.nombre}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="flex flex-col justify-between p-6">
              <div>
                <p className="text-[10px] uppercase tracking-[0.2em] text-[#8C6239]">
                  {productoDetalle.categoria}
                </p>
                <h3 className="mt-2 font-serif text-2xl font-normal text-[#161513]">
                  {productoDetalle.nombre}
                </h3>
                <p className="mt-1 text-lg font-medium text-[#161513]">
                  {productoDetalle.precio}
                </p>
                <p className="mt-4 text-xs text-stone-500">
                  {productoDetalle.material}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-stone-600">
                  {productoDetalle.descripcion}
                </p>
              </div>

              <div className="mt-6">
                {productoDetalle.disponible ? (
                  <a
                    href={linkWhatsAppProducto(productoDetalle)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex w-full items-center justify-center gap-2 bg-[#161513] py-3 text-xs font-medium uppercase tracking-[0.14em] text-[#F6F3EE] transition hover:bg-[#8C6239]"
                  >
                    Pedir por WhatsApp
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <button
                    disabled
                    className="w-full cursor-not-allowed bg-stone-200 py-3 text-xs font-medium uppercase tracking-[0.14em] text-stone-500"
                  >
                    Agotado temporalmente
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}