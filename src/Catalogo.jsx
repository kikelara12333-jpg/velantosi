
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  ChevronLeft, ShieldCheck, Factory, Zap, Building2, 
  Droplets, Phone, HardHat, Construction, Paintbrush 
} from 'lucide-react';
import { Link } from 'react-router-dom';

// --- SUSTITUYE EL COMPONENTE TARJETASISTEMA CON ESTO ---
const TarjetaSistema = ({ item }) => {
  const [fotoIndex, setFotoIndex] = useState(0);

  const siguienteFoto = (e) => {
    e.preventDefault();
    if (item.fotos && item.fotos.length > 0) {
      setFotoIndex((prev) => (prev === item.fotos.length - 1 ? 0 : prev + 1));
    }
  };

  const imagenAMostrar = (item.fotos && item.fotos.length > 0) 
    ? item.fotos[fotoIndex] 
    : "/placeholder.jpg";

  return (
    <div className="bg-white rounded-3xl overflow-hidden shadow-xl border border-slate-200 flex flex-col h-full hover:border-blue-500 transition-all duration-300">
      {/* 1. Imagen con Etiqueta de Identificación */}
      <div className="h-64 relative overflow-hidden bg-slate-100" onClick={siguienteFoto}>
        <img 
          src={imagenAMostrar} 
          className="w-full h-full object-cover" 
          alt={item.nombre} 
        />
        <div className="absolute top-4 left-4 bg-[#1B365D] text-white text-[9px] font-bold px-3 py-1 rounded-md uppercase tracking-tighter shadow-lg">
          SISTEMA {item.tag}
        </div>
      </div>

      {/* 2. Cuerpo de la Ficha Técnica */}
      <div className="p-6 flex flex-col flex-1">
        <div className="mb-4">
          <h3 className="text-xl font-black text-slate-900 uppercase leading-none mb-1">
            {item.nombre}
          </h3>
          <p className="text-blue-600 text-[10px] font-bold uppercase tracking-widest">
            Ingeniería en Recubrimientos
          </p>
        </div>

        {/* 3. Descripción del uso */}
        <p className="text-slate-600 text-sm leading-snug mb-6 flex-1 border-l-2 border-slate-200 pl-3 italic">
          "{item.desc}"
        </p>

        {/* 4. Tabla de Datos Técnicos */}
        <div className="space-y-2 bg-slate-50 p-4 rounded-xl border border-slate-100">
           <p className="text-[8px] font-black text-slate-400 uppercase mb-2 tracking-[0.2em]">Especificaciones del Sistema</p>
          {item.especificaciones.map((esp, i) => (
            <div key={i} className="flex items-center gap-2 text-[10px] font-bold text-slate-700 uppercase">
              <div className="w-1.5 h-1.5 bg-blue-500 rounded-full shadow-sm"></div>
              {esp}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
// --- 2. COMPONENTE PRINCIPAL ---
const CatalogoFinal = () => {
  const rutaLogo = "/velanto-log.png"; 

  const todosLosSistemas = [
    { id: 1, cat: "industrial", nombre: "Autonivelante Epóxico", tag: "Grado Farmacéutico", desc: "Superficie aséptica de alta planicidad, sin juntas.", especificaciones: ["Espesor: 1-3 mm", "Norma: ISO", "Acabado: Espejo"], fotos: ["/fotos/autonivelante/autoniv3.jpeg", 
		"/obra1.jpeg",
		"/fotos/autonivelante/autoniv4.jpeg",
		"/fotos/autonivelante/autoniv5.jpeg",
		"/fotos/autonivelante/autoniv2.jpeg",
		"/fotos/autonivelante/autoniv1.jpeg"
		]},
    { id: 2, cat: "industrial", nombre: "Mortero Epóxico", tag: "Carga Pesada", desc: "Reforzado con sílice para rehabilitar firmes dañados.", especificaciones: ["Espesor: 5-8 mm", "Dureza: Shore D 85", "Uso: Montacargas"], fotos: ["/fotos/mortero/mort1.jpeg",
		"/fotos/mortero/mort2.jpeg",
		"/fotos/mortero/mort3.jpeg",
		"/fotos/base-mor/imagen5.png",
		"/fotos/base-mor/imagen4.png",
		"/fotos/base-mor/imagen6.png"
		] },
    { id: 3, cat: "industrial", nombre: "Cáscara de Naranja", tag: "Antiderrapante Sutil", desc: "Textura equilibrada para seguridad y limpieza.", especificaciones: ["Textura: Media", "Mantenimiento: Bajo", "Resistencia: Abrasión"], fotos: ["/fotos/cascara/bodega1.png",
		"/fotos/cascara/imagen14.jpg",
		"/fotos/cascara/imagen15.jpg",
		"/fotos/cascara/obra3.jpeg"
		] },
    { id: 4, cat: "industrial", nombre: "Uretanos Cementicios", tag: "Resistencia Térmica", desc: "Blindaje contra choques térmicos y químicos.", especificaciones: ["Soporte: -40°C a 120°C", "Uso: Alimenticio", "Limpieza: Vapor"], fotos: ["/obra2.jpeg"] },
    { id: 5, cat: "industrial", nombre: "Sistemas Antiderrapantes", tag: "Seguridad Máxima", desc: "Saturación de agregados minerales para zonas críticas.", especificaciones: ["Grano: Sílice / Cuarzo", "Adherencia: 100%", "Zonas: Críticas"], fotos: ["/fotos/antiderrapante/cananti4.jpeg",
		"/fotos/antiderrapante/cananti3.jpeg",
		"/fotos/antiderrapante/anti12.png",
		"/fotos/antib.jpeg",
		"/cochera.jpeg"
		] },
    { id: 6, cat: "decorativo", nombre: "Terrazos", tag: "Alta Estética", desc: "Sistema premium que combina resinas de alto desempeño con mármoles y cuarzos seleccionados", especificaciones: ["Vida útil: +25 años", "Brillo: Alto", "Mantenimiento: Mínimo"], fotos: ["/obra3.jpeg"] },
    { id: 7, cat: "decorativo", nombre: "Hojuelas (Flakes)", tag: "Diseño Moderno", desc: "Multicolor y resistente a químicos.", especificaciones: ["Resistencia: Aceites", "Acabado: Rugoso/Liso", "Uso: Cochera/Comercio"], fotos: ["/fotos/hojuela/hoj1.jpeg",
		"/fotos/hojuela/hojuela.jpeg",
		"/fotos/hojuela/cochera.png",
		"/fotos/hojuela/hojuela1.jpeg"
		] },
    { id: 8, cat: "mantenimiento", nombre: "Bacheo y Reparaciones", tag: "Curado Rápido", desc: "Restauración de oquedades para evitar paros operativos.", especificaciones: ["Curado: 2-4 horas", "Adherencia: Mecánica", "Material: Grout"], fotos: ["/fotos/mortero/ajo8.jpg",
		"/fotos/mortero/ajo9.jpg",
		"/fotos/mortero/ajo11.jpg",
		"serv-especializado.jpeg",
		"/fotos/mortero/ajo12.jpg",
		"fotos/mortb.jpeg",
		"/fotos/mortero/ajo13.jpg",
		"/fotos/mortero/ajo14.jpg",
		"/fotos/mortero/ajo15.jpg",
		"/fotos/mortero/ajo16.jpg",
		"/fotos/mortero/ajo17.jpg"
		] },
    { id: 9, cat: "mantenimiento", nombre: "Juntas Constructivas", tag: "Flexibilidad", desc: "Sellado elástico estructural.", especificaciones: ["Elongación: +600%", "Norma: ASTM", "Acabado: Elástico"], fotos: ["/fotos/fmf/sello.jpeg"] },
    { id: 10, cat: "impermeabilizantes", nombre: "Poliuretanos", tag: "Protección UV", desc: "Capa final protectora contra rayos solares.", especificaciones: ["Resistencia: Rayos UV", "Acabado: Mate/Brillo", "Uso: Exterior"], fotos: ["/fotos/sello/bodega.png",
		"/fotos/sello/poli1.jpg",
		"/fotos/ajolo/ajo6.jpg"
		] },
    { id: 11, cat: "mantenimiento", nombre: "Señalizaciones", tag: "Seguridad Vial", desc: "Delimitación de áreas bajo normatividad NOM.", especificaciones: ["Pintura: Tráfico Pesado", "Visibilidad: Alta", "Uso: NOM-026"], fotos: ["/fotos/senalizacion/senal11.png",
		"/fotos/senalizacion/senal12.png",
		"/fotos/senalizacion/senal14.png",
		"/fotos/senalizacion/senal15.png",
		"/fotos/senalizacion/senal.jpeg",
		"/fotos/senalizacion/senal3.jpeg"
		] },
    { id: 12, cat: "mantenimiento", nombre: "Asfaltos", tag: "Pavimentos", desc: "Mantenimiento y sellado de vialidades exteriores.", especificaciones: ["Tipo: Manto/Sello", "Uso: Vialidad", "Durabilidad: Alta"], fotos: ["/fotos/asfaltos/asf1.jpg",
		"/fotos/asfaltos/asf2.jpg",
		"/fotos/asfaltos/asf3.jpg",
		"/fotos/asfaltos/asf4.jpg",
		"/fotos/asfaltos/asf5.jpg",
		"/fotos/asfaltos/asf6.jpg",
		"/fotos/asfaltos/asf7.jpg",
		"/fotos/asfaltos/asf8.jpg",
		"/fotos/asfaltos/asf9.jpg"
		] },
    { id: 13, cat: "impermeabilizantes", nombre: "Impermeabilizantes", tag: "Estanqueidad", desc: "Sistemas para cisternas, muros y azoteas.", especificaciones: ["Garantía: 5-10 años", "Uso: Cisternas", "Resistencia: Agua"], fotos: ["/fotos/imper/imper1.jpg",
		"/fotos/imper/imper2.jpg",
		"/fotos/imper/imper3.jpg",
		"/fotos/imper/imper4.jpg",
		"/fotos/imper/imper5.jpg",
		"/fotos/imper/imper6.jpg",
		"/fotos/imper/imper7.jpg",
		"/fotos/imper/imper8.jpg",
		"/fotos/imper/imper9.jpg",
		] },
    { id: 14, cat: "decorativo", nombre: "Otros Recubrimientos", tag: "Soluciones a Medida", desc: "Soluciones especializadas para casa o industria.", especificaciones: ["Uso: Residencial/Industrial", "Diseño: Personalizado", "Calidad: VelantoSI"], fotos: ["/otro1.jpg",
		"/otro2.jpg",
		"/otro3.jpg",
		"/marmo.jpeg",
		"/marmol2.jpeg"
		] },
    { id: 15, 
  	cat: "industrial", 
  	nombre: "Refuerzo con Fibra de Vidrio", 
  	tag: "Protección Anticorrosiva", 
  	desc: "Laminado de alta resistencia mecánica y química para contención de líquidos agresivos.", 
  	especificaciones: ["Refuerzo: Mat 1.5 / Tejido", "Resistencia: Ácidos y Álcalis", "Uso: Cisternas y 	Cárcamos"], 
  		fotos: ["/fotos/tecama/fib-vid7.jpg", 
		"/fotos/tecama/fib-vid5.jpg",
		"/fotos/tecama/fib-vid4.jpg",
		"/fotos/tecama/fib-vid3.jpg",
		"/fotos/tecama/fib-vid1.jpg"
		] },
  ];

  const categorias = [
    { id: "industrial", titulo: "Industrial", icono: <Factory size={20} /> },
    { id: "mantenimiento", titulo: "Mantenimiento", icono: <Construction size={20} /> },
    { id: "impermeabilizantes", titulo: "Protección", icono: <Droplets size={20} /> },
    { id: "decorativo", titulo: "Decorativo", icono: <Paintbrush size={20} /> }
  ];

  return (
    <div className="bg-slate-50 min-h-screen font-sans text-slate-900 pb-20 antialiased scroll-smooth">
      <nav className="bg-white border-b border-slate-200 sticky top-0 z-[100] px-4 shadow-md">
        <div className="container mx-auto flex justify-between items-center h-24">

          <Link to="/" className="text-slate-400"><ChevronLeft size={28} /></Link>
          <div className="flex flex-col items-center">
            <img src={rutaLogo} alt="Velanto" className="h-14 md:h-20 w-auto object-contain" />
            <span className="text-[7px] font-black tracking-[0.4em] text-slate-400 uppercase mt-1">Ingeniería en Recubrimientos</span>
          </div>
          <div className="w-10"></div>
        </div>
<div className="flex gap-3 overflow-x-auto pb-4 no-scrollbar -mx-2 px-2 md:justify-center">
  {categorias.map((cat) => (
    <a 
      key={cat.id} 
      href={`#${cat.id}`} 
      className="flex-none flex items-center gap-2 bg-slate-100 border border-slate-200 px-4 py-2 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-500 hover:bg-[#1B365D] hover:text-white hover:border-[#1B365D] transition-all active:scale-95 shadow-sm"
    >
      <span className="opacity-70">{cat.icono}</span>
      {cat.titulo}
    </a>
  ))}
</div>
      </nav>

      <header className="bg-[#1B365D] py-16 md:py-24 px-6 text-center">
        <h1 className="text-4xl md:text-7xl font-black text-white uppercase tracking-tighter italic leading-tight">
          Catálogo de <span className="text-blue-400">Sistemas</span>
        </h1>
        <p className="text-blue-100/40 text-[9px] font-black uppercase tracking-[0.5em] mt-4">Soluciones de Ingeniería VelantoSI</p>
      </header>

      <main className="container mx-auto px-4 -mt-10 space-y-24">
        {categorias.map((cat) => (
          <section key={cat.id} id={cat.id} className="scroll-mt-45 space-y-8">
            {/* NUEVO DISEÑO DE TÍTULO DE SECCIÓN */}
<div className="flex items-center gap-4 bg-gradient-to-r from-[#1B365D] to-[#2563EB] p-4 rounded-2xl shadow-xl w-full md:w-fit group">
  {/* Icono con efecto de cristal */}
  <div className="bg-white/20 backdrop-blur-md text-white p-3 rounded-xl shadow-inner flex items-center justify-center">
    {cat.icono}
  </div>
  
  <div className="flex flex-col">
    <h2 className="text-xl font-black uppercase text-white tracking-wider leading-none">
      {cat.titulo}
    </h2>
    {/* Línea decorativa que se expande */}
    <div className="h-1 w-8 bg-blue-300 rounded-full mt-2 group-hover:w-full transition-all duration-700 ease-in-out"></div>
  </div>
</div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {todosLosSistemas
                .filter(s => s.cat === cat.id)
                .map((item) => (
                  <TarjetaSistema key={item.id} item={item} />
                ))}
            </div>
          </section>
        ))}
      </main>

      <a href="https://wa.me/525562201871" target="_blank" className="fixed bottom-6 right-6 z-[110] bg-[#25D366] text-white p-4 rounded-full shadow-2xl active:scale-90 transition-all">
        <Phone size={28} />
      </a>

      <footer className="bg-slate-900 text-white pt-20 pb-10">
  <div className="container mx-auto px-6">
    <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-16">
      
      {/* Columna 1: Marca y Propuesta */}
      <div className="space-y-6">
        <div className="flex flex-col">
          <span className="text-2xl font-black italic tracking-tighter uppercase">
            Velanto<span className="text-blue-500">SI</span>
          </span>
          <span className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em]">
            Soluciones Ilimitadas
          </span>
        </div>
        <p className="text-slate-500 text-xs leading-relaxed max-auto md:mx-0">
          Más de 20 años de experiencia en la aplicación de sistemas epóxicos y mantenimiento industrial de alta especialidad.
        </p>
      </div>

      {/* Columna 2: Contacto Directo */}
      <div className="space-y-6">
        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-500">Contacto</h4>
        <ul className="space-y-3 text-xs text-slate-400">
          <li className="flex items-start gap-3">
            <Phone size={18} className="text-blue-500 shrink-0" />
            <span>55 6220 1871</span>
          </li>
          <li className="flex items-start gap-3">
            <Building2 size={18} className="text-blue-500 shrink-0" />
            <span>Ixtapaluca, Estado de México.<br/>Cobertura en todo México.</span>
          </li>
        </ul>
      </div>

      {/* Columna 3: Navegación Rápida */}
      <div className="space-y-6">
        <h4 className="text-[10px] font-black uppercase tracking-[0.2em] text-blue-500">Sistemas</h4>
        <div className="grid grid-cols-2 gap-2">
          {categorias.map(cat => (
            <a 
              key={cat.id} 
              href={`#${cat.id}`} 
              className="text-sm text-slate-400 hover:text-white transition-colors"
            >
              • {cat.titulo}
            </a>
          ))}
        </div>
      </div>

    </div>

    {/* Barra Inferior (Legales) */}
    <div className="pt-8 border-t border-slate-800 flex flex-col md:flex-row justify-between items-center gap-6">
      <p className="text-slate-500 text-[10px] uppercase font-bold tracking-widest text-center md:text-left">
        © {new Date().getFullYear()} VelantoSi. Todos los derechos reservados.
      </p>
      <div className="flex gap-6">
        <a href="#" className="text-slate-500 hover:text-blue-400 text-[10px] font-bold uppercase tracking-widest transition-colors">
          Aviso de Privacidad
        </a>
        <a href="#" className="text-slate-500 hover:text-blue-400 text-[10px] font-bold uppercase tracking-widest transition-colors">
          Términos de Servicio
        </a>
      </div>
    </div>
  </div>
</footer>
    </div>
  );
};

export default CatalogoFinal;