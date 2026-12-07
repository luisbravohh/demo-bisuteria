"use client";

import React, { useState, useEffect } from "react";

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

// ============================================================================
// CONFIGURACIÓN RÁPIDA PARA EL CLIENTE
// ============================================================================
const NOMBRE_TIENDA = "AURA Bisutería";
const WHATSAPP_NUMERO = "584241545500"; // Formato internacional sin '+'
const DRIVE_PDF_CATALOGO_URL = "https://drive.google.com/file/d/1Ho1XhTyt6P2MHUZy9q9DF716zqqPhkK4/view?usp=drive_link";
// ============================================================================

const PRODUCTOS_DEMO: Producto[] = [
  {
    id: "1",
    categoria: "Collares",
    nombre: "Choker Perlas de Río & Oro Laminado",
    precio: "$18",
    material: "Acero inoxidable / Perla natural",
    descripcion: "Diseño delicado resistente al agua, ideal para uso diario o eventos.",
    imagen: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?w=700&q=80",
    disponible: true,
  },
  {
    id: "2",
    categoria: "Zarcillos",
    nombre: "Argollas Orgánicas Baño de Oro 18k",
    precio: "$14",
    material: "Bronce con baño de oro 18k",
    descripcion: "Livianas, hipoalergénicas y con cierre seguro a presión.",
    imagen: "https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=700&q=80",
    disponible: true,
  },
  {
    id: "3",
    categoria: "Pulseras",
    nombre: "Set Trío Esencia Minimal",
    precio: "$22",
    material: "Acero quirúrgico dorado",
    descripcion: "Tres pulseras ajustables que puedes usar juntas o por separado.",
    imagen: "https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=700&q=80",
    disponible: true,
  },
  {
    id: "4",
    categoria: "Anillos",
    nombre: "Anillo Ajustable Cuarzo Rosa",
    precio: "$15",
    material: "Piedra natural y acero dorado",
    descripcion: "Talla adaptable con piedra natural pulida a mano.",
    imagen: "https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=700&q=80",
    disponible: true,
  },
  {
    id: "5",
    categoria: "Collares",
    nombre: "Cadena Eslabón Fino + Dije Sol",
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
    material: "Collar + Zarcillos + Caja de regalo",
    descripcion: "Incluye empaque listo para obsequiar y tarjeta personalizada.",
    imagen: "https://images.unsplash.com/photo-1573408301185-9146fe634ad0?w=700&q=80",
    disponible: false,
  },
];

export default function BisuteriaLandingPage() {
  const [productos, setProductos] = useState<Producto[]>(PRODUCTOS_DEMO);
  const [categoriaActiva, setCategoriaActiva] = useState<string>("Todos");

  // Carga automática desde Google Sheets si el cliente configuró su enlace CSV
useEffect(() => {
    fetch("/api/catalogo")
      .then((res) => res.json())
      .then((data) => {
        if (!data.csv) return;

        const filas = data.csv.split("\n").slice(1);
        const cargados: Producto[] = filas
          .filter((fila: string) => fila.trim() !== "")
          .map((fila: string, idx: number) => {
            // Columnas esperadas en Google Sheets:
            // categoria | nombre | precio | material | descripcion | imagen | disponible (SI/NO)
            const [categoria, nombre, precio, material, descripcion, imagen, disp] =
              fila.split(",");
            return {
              id: String(idx + 1),
              categoria: categoria?.trim() || "Colección",
              nombre: nombre?.trim() || "Pieza sin nombre",
              precio: precio?.trim() || "$0",
              material: material?.trim() || "Acero inoxidable",
              descripcion: descripcion?.trim() || "",
              imagen: imagen?.trim() || PRODUCTOS_DEMO[0].imagen,
              disponible: disp?.trim().toUpperCase() !== "NO",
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
    const mensaje = `Hola ${NOMBRE_TIENDA}, me interesa la pieza *${prod.nombre}* (${prod.precio}). ¿Tienen disponibilidad y cómo es el envío/pago?`;
    return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
  };

  const linkWhatsAppGeneral = () => {
    const mensaje = `Hola ${NOMBRE_TIENDA}, vi su página web y quisiera hacer una consulta.`;
    return `https://wa.me/${WHATSAPP_NUMERO}?text=${encodeURIComponent(mensaje)}`;
  };

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-stone-800 font-sans">
      {/* NAVBAR */}
      <header className="sticky top-0 z-30 bg-[#FAF8F5]/90 backdrop-blur-md border-b border-stone-200/70">
        <div className="max-w-6xl mx-auto px-4 py-4 flex items-center justify-between">
          <span className="text-xl font-serif tracking-widest font-semibold text-stone-900">
            {NOMBRE_TIENDA}
          </span>
          <nav className="hidden md:flex gap-8 text-sm text-stone-600">
            <a href="#catalogo" className="hover:text-amber-800 transition">
              Catálogo
            </a>
            <a href="#beneficios" className="hover:text-amber-800 transition">
              Materiales
            </a>
            <a href="#envios" className="hover:text-amber-800 transition">
              Envíos y Pagos
            </a>
          </nav>
          <a
            href={linkWhatsAppGeneral()}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-full bg-stone-900 text-white text-sm font-medium hover:bg-amber-900 transition"
          >
            Comprar por WhatsApp
          </a>
        </div>
      </header>

      {/* HERO SECTION */}
      <section className="max-w-6xl mx-auto px-4 py-16 md:py-24 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
        <div>
          <span className="inline-block px-3 py-1 rounded-full bg-amber-100 text-amber-900 text-xs font-semibold tracking-wider uppercase mb-4">
            Nueva Colección 2026
          </span>
          <h1 className="text-4xl md:text-5xl font-serif font-medium text-stone-900 leading-tight">
            Piezas minimalistas que elevan tu estilo todos los días.
          </h1>
          <p className="text-stone-600 mt-5 text-lg leading-relaxed">
            Bisutería artesanal en acero inoxidable, baño de oro 18k y piedras naturales.
            Diseños resistentes al agua con envíos a toda Venezuela.
          </p>

          <div className="mt-8 flex flex-wrap gap-4">
            <a
              href="#catalogo"
              className="px-6 py-3.5 rounded-full bg-amber-800 text-white font-medium hover:bg-amber-900 transition shadow-sm"
            >
              Ver Catálogo Online
            </a>
            <a
              href={DRIVE_PDF_CATALOGO_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="px-6 py-3.5 rounded-full border border-stone-300 bg-white text-stone-800 font-medium hover:border-stone-900 transition"
            >
              📄 Catálogo PDF (Drive)
            </a>
          </div>
        </div>

        <div className="relative">
          <img
            src="https://images.unsplash.com/photo-1617038220319-276d3cfab638?w=900&q=80"
            alt="Colección de bisutería artesanal"
            className="w-full h-[440px] object-cover rounded-3xl shadow-lg"
          />
          <div className="absolute -bottom-5 left-6 bg-white px-5 py-3.5 rounded-2xl shadow-md border border-stone-100">
            <p className="text-xs text-stone-500">Métodos de pago</p>
            <p className="text-sm font-semibold text-stone-900">
              Pago Móvil • Zelle • Binance • Efectivo
            </p>
          </div>
        </div>
      </section>

      {/* BENEFICIOS / MATERIALES */}
      <section id="beneficios" className="bg-white border-y border-stone-200/70 py-12">
        <div className="max-w-6xl mx-auto px-4 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="p-4">
            <p className="text-2xl mb-2">✨</p>
            <h3 className="font-semibold text-stone-900">Acero y Baño de Oro 18k</h3>
            <p className="text-sm text-stone-600 mt-1">
              Materiales seleccionados para mantener su brillo y evitar alergias.
            </p>
          </div>
          <div className="p-4">
            <p className="text-2xl mb-2">🎁</p>
            <h3 className="font-semibold text-stone-900">Empaque Listo para Regalo</h3>
            <p className="text-sm text-stone-600 mt-1">
              Cada pedido incluye bolsita protectora o cajita ideal para obsequiar.
            </p>
          </div>
          <div className="p-4">
            <p className="text-2xl mb-2">🚚</p>
            <h3 className="font-semibold text-stone-900">Delivery y Envíos Nacionales</h3>
            <p className="text-sm text-stone-600 mt-1">
              Entregas el mismo día en Caracas y envíos por Zoom / MRW a todo el país.
            </p>
          </div>
        </div>
      </section>

      {/* CATÁLOGO INTERACTIVO (EDITABLE POR GOOGLE SHEETS + PDF DRIVE) */}
      <section id="catalogo" className="max-w-6xl mx-auto px-4 py-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
          <div>
            <h2 className="text-3xl font-serif font-medium text-stone-900">
              Catálogo Disponible
            </h2>
            <p className="text-stone-600 mt-1">
              Filtra por categoría y pide tu pieza favorita directamente por WhatsApp.
            </p>
          </div>

          <a
            href={DRIVE_PDF_CATALOGO_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm font-medium text-amber-800 underline hover:text-amber-950"
          >
            Descargar lista de precios completa en PDF →
          </a>
        </div>

        {/* Pestañas de Categorías */}
        <div className="flex flex-wrap gap-2 mb-10">
          {categorias.map((cat) => (
            <button
              key={cat}
              onClick={() => setCategoriaActiva(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition cursor-pointer ${
                categoriaActiva === cat
                  ? "bg-stone-900 text-white"
                  : "bg-white text-stone-700 border border-stone-200 hover:border-stone-400"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grilla de Productos */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {productosFiltrados.map((prod) => (
            <article
              key={prod.id}
              className="bg-white rounded-2xl border border-stone-200/80 overflow-hidden shadow-sm flex flex-col justify-between hover:shadow-md transition"
            >
              <div>
                <div className="relative h-64 bg-stone-100">
                  <img
                    src={prod.imagen}
                    alt={prod.nombre}
                    className="w-full h-full object-cover"
                  />
                  {!prod.disponible && (
                    <span className="absolute top-3 right-3 px-3 py-1 rounded-full bg-stone-900/85 text-white text-xs font-medium">
                      Agotado
                    </span>
                  )}
                </div>

                <div className="p-5">
                  <div className="flex items-center justify-between text-xs text-amber-800 font-medium uppercase tracking-wider">
                    <span>{prod.categoria}</span>
                    <span>{prod.material}</span>
                  </div>

                  <div className="flex items-start justify-between gap-2 mt-2">
                    <h3 className="text-lg font-semibold text-stone-900 leading-snug">
                      {prod.nombre}
                    </h3>
                    <span className="text-lg font-bold text-stone-900 shrink-0">
                      {prod.precio}
                    </span>
                  </div>

                  <p className="text-sm text-stone-600 mt-2">{prod.descripcion}</p>
                </div>
              </div>

              <div className="p-5 pt-0">
                {prod.disponible ? (
                  <a
                    href={linkWhatsAppProducto(prod)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="block w-full text-center py-3 px-4 rounded-xl bg-amber-800 text-white text-sm font-medium hover:bg-amber-900 transition"
                  >
                    Pedir por WhatsApp
                  </a>
                ) : (
                  <button
                    disabled
                    className="block w-full text-center py-3 px-4 rounded-xl bg-stone-200 text-stone-500 text-sm font-medium cursor-not-allowed"
                  >
                    Temporalmente agotado
                  </button>
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* CÓMO COMPRAR / ENVÍOS */}
      <section id="envios" className="max-w-4xl mx-auto px-4 py-12">
        <div className="bg-amber-900 text-amber-50 rounded-3xl p-8 md:p-12 text-center">
          <h2 className="text-2xl md:text-3xl font-serif font-medium">
            ¿Quieres un diseño personalizado o pedidos al mayor?
          </h2>
          <p className="text-amber-100/90 mt-3 max-w-xl mx-auto text-sm md:text-base">
            Escríbenos directamente y te asesoramos con combinaciones, disponibilidad
            inmediata y precios especiales para emprendedoras.
          </p>
          <a
            href={linkWhatsAppGeneral()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block mt-6 px-7 py-3.5 rounded-full bg-white text-stone-900 font-semibold text-sm hover:bg-amber-50 transition"
          >
            Hablar por WhatsApp
          </a>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-stone-200 py-8 mt-8 text-center text-sm text-stone-500">
        <p>© {new Date().getFullYear()} {NOMBRE_TIENDA}. Todos los derechos reservados.</p>
        <p className="mt-1 text-xs">
          Sitio web desarrollado por <span className="font-semibold text-stone-700">PhotonCoding</span>
        </p>
      </footer>
    </div>
  );
}