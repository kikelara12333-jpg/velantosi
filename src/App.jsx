
import React, { useState, useEffect } from 'react';
import logo from './assets/logo-velanto.png'; 
import { Link } from 'react-router-dom';
import { 
  ArrowRight, 
  Phone, 
  ShieldCheck, 
  CheckCircle2, 
  FileText, 
  Warehouse, 
  Home, 
  Menu, 
  X, 
  Clock,
  MapPin,
  Globe,  
  Mail    
} from 'lucide-react';

const App = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPrivacyOpen, setIsPrivacyOpen] = useState(false); 
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const services = [
    {
      title: "Sistemas Industriales y Morteros",
      description: "Recubrimientos de alto desempeño y morteros epóxicos para corrección de baches. Diseñados para soportar carga pesada, químicos y aceites en naves industriales.",
      icon: <Warehouse className="w-10 h-10 text-white" />,
      items: ["Morteros de alta resistencia", "Pisos Autonivelantes", "Plantas de producción", "Resistencia al impacto"]
    },
    {
      title: "Tratamiento de Juntas",
      description: "Reparación profesional de juntas constructivas y de control. Utilizamos selladores elásticos de poliuretano para evitar despostillamientos y filtraciones.",
      icon: <ShieldCheck className="w-10 h-10 text-white" />,
      items: ["Sellado de juntas de control", "Tratamiento de grietas", "Protección de losas", "Mantenimiento preventivo"]
    },
    {
      title: "Sistemas Decorativos y de Cuarzo",
      description: "Estética de alta gama con efectos marmoleados, hojuela y cuarzo pigmentado. Durabilidad superior con acabados de distinción para cualquier área.",
      icon: <Home className="w-10 h-10 text-white" />,
      items: ["Efecto Marmoleado y Hojuela", "Cuarzo y Terrazo", "Locales comerciales", "Residencias de lujo"]
    },
    {
      title: "Sistemas de Impermeabilización",
      description: "Soluciones de protección contra humedad y filtraciones en techos, terrazas y áreas críticas. Garantizamos la estanqueidad de sus superficies.",
      icon: <Globe size={40} className="text-white" />,
      items: ["Impermeabilización de azoteas", "Sistemas para áreas húmedas", "Garantía de adherencia", "Protección de estructuras"]
    }
  ];
  
 const galleryData = [
    { img: "/fotos/bodega.png", title: "Piso Epóxico Industrial", location: "Nave Industrial" },
    { img: "/fotos/bodega1.png", title: "Acabado Autonivelante", location: "Bodega Logística" },
    { img: "/fotos/mortero/mortero.jpeg", title: "Mortero Epoxico", location: "Area de Alberca" },
    { img: "/fotos/fibra-anti/anti11.png", title: "Sistema Antiderrapante", location: "Estacionamiento" },
    { img: "/fotos/fmf/sello.jpeg", title: "Sello en fachadas e imper", location: "Centro comercial" },
    { img: "/fotos/hojuela/cochera.png", title: "Cochera Residencial", location: "Acabado de Alta Gama" }
  ];

  return (
    <div className="min-h-screen bg-slate-50 font-sans text-slate-900 selection:bg-blue-100 selection:text-blue-900 scroll-smooth">

      {/* Barra de Ubicación Superior - Actualizada a Azul Acero */}
<div className="bg-slate-950 text-white py-2 border-b border-blue-900/30 relative md:fixed md:top-0 w-full z-[60]">
  <div className="container mx-auto px-6 flex flex-col sm:flex-row justify-center items-center gap-2 sm:gap-8 text-[10px] sm:text-xs font-bold tracking-widest uppercase">
    <div className="flex items-center gap-2 text-blue-400">
      <MapPin size={14} strokeWidth={3} />
      <span>Estado de México & CDMX</span>
    </div>
    <div className="hidden sm:block w-1.5 h-1.5 bg-slate-800 rounded-full"></div>
    <div className="flex items-center gap-2 text-slate-300">
      <CheckCircle2 size={14} className="text-blue-500" />
      <span>Calidad Certificada</span>
    </div>
    <div className="hidden sm:block w-1.5 h-1.5 bg-slate-800 rounded-full"></div>
    <div className="flex items-center gap-2 text-slate-300">
      <Globe size={14} className="text-blue-400" />
      <span>Servicio Nacional</span>
    </div>
  </div>
</div>

<nav className={`fixed w-full z-50 transition-all duration-500 ${
	scrolled
	   ? 'bg-white/95 backdrop-blur-md py-3 top-0' : 'bg-white/80 backdrop-blur-sm py-6 top-[40px] md:top-14' 
}`}>
  <div className="container mx-auto px-6 flex justify-between items-center">
    
    {/* Logo con brillo sutil */}
  <Link to="/" className="flex items-center group transition-all duration-500 max-w-[40%] sm:max-w-[50%]">
  <div className="flex-shrink-0 transition-transform duration-500 group-hover:scale-105">
    <img
        src={logo} 
        alt="VelantoSI" 
        className={`w-auto object-contain transition-all duration-500 drop-shadow-[0_0_20px_rgba(59,130,246,0.3)] ${
    scrolled ? 'h-12 md:h-16' : 'h-24 sm:h-32 md:h-52'
  }`}
      />
   </div>
   </Link>

    {/* Desktop Nav - Quitamos el naranja del hover y del botón */}
    <div className="hidden lg:flex items-center gap-8">
      {['Inicio', 'Servicios', 'Nosotros', 'Portafolio'].map((item) => (
        <a key={item} href={`#${item.toLowerCase()}`} className="text-white/80 hover:text-blue-400 transition-colors font-bold text-xs uppercase tracking-widest">
          {item}
        </a>
      ))}
      <a href="#contacto" className="bg-blue-900 hover:bg-blue-800 text-white px-8 py-3 rounded-xl font-black uppercase tracking-widest text-[10px] transition-all shadow-lg border border-blue-700/50">
        Cotizar Proyecto
      </a>
    </div>

    {/* Mobile Button */}
    <button 
	className="lg:hidden text-white p-2" 
	onClick={() => setIsMenuOpen(!isMenuOpen)}
    >
      {isMenuOpen ? <X size={35} /> : <Menu size={35} />}
    </button>
  </div>
{isMenuOpen && (
          <>
            <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-md z-[60]" onClick={() => setIsMenuOpen(false)}></div>
            <div className="lg:hidden bg-slate-900 border-t border-white/5 fixed top-0 right-0 h-full w-[280px] p-8 flex flex-col gap-8 shadow-2xl z-[70] animate-in slide-in-from-right duration-300">
              <button onClick={() => setIsMenuOpen(false)} className="text-white self-end"><X size={32}/></button>
              <img src={logo} className="h-20 w-auto object-contain mb-4" />
              <a href="#inicio" onClick={() => setIsMenuOpen(false)} className="text-white text-xl font-black uppercase tracking-tighter italic">Inicio</a>
              <a href="#servicios" onClick={() => setIsMenuOpen(false)} className="text-white text-xl font-black uppercase tracking-tighter italic">Servicios</a>
              <a href="#nosotros" onClick={() => setIsMenuOpen(false)} className="text-white text-xl font-black uppercase tracking-tighter italic">Nosotros</a>
              <a href="#portafolio" onClick={() => setIsMenuOpen(false)} className="text-white text-xl font-black uppercase tracking-tighter italic">Portafolio</a>
              <a href="#contacto" onClick={() => setIsMenuOpen(false)} className="bg-blue-900 text-white text-center py-4 rounded-xl font-black uppercase tracking-widest">Cotizar Ahora</a>
            </div>
          </>
        )}
</nav>    
 
 {/* Hero Section */}
      <section 
	id="inicio" 
	className="relative min-h-screen flex items-center overflow-hidden pt-64 md:pt-40 lg:pt-0 bg-slate-50">
	
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 bg-slate-900">
          <img 
            src="/fondo-hero.png" 
            className="w-full h-full object-cover opacity-40 grayscale"
            alt="Piso epóxico instalado por VelantoSI"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-900/80 to-transparent"></div>
        </div>
    <div className="container mx-auto px-6 relative z-10">
          <div className="max-w-4xl mt-10 md:mt-10">
            <div className="inline-flex items-center gap-2 bg-blue-900/20 border border-blue-500/30 text-blue-400 px-4 py-1.5 rounded-full mb-6 animate-pulse">
              <Clock size={16} />
              <span className="text-sm font-bold uppercase tracking-wider text-[10px] md:text-sm">20 años de experiencia nos respaldan
	     </span>
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white leading-[1.1] mb-6 italic uppercase tracking-tighter">
              Soluciones en Recubrimientos Epóxicos <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 via-slate-100 to-blue-900">
                Resistencia que Transforma
              </span>
            </h1>
            <p className="text-xl text-slate-300 mb-8 max-w-2xl leading-relaxed">
              Especialistas en instalación de recubrimientos para la industria y el hogar. Durabilidad extrema, estética superior y entrega en tiempo récord.
            </p>
         <div className="flex flex-col sm:flex-row gap-4">
  {/* Botón Principal - Azul Navy */}
  <a href="#contacto" className="group bg-blue-900 hover:bg-blue-800 text-white px-8 py-4 rounded-xl font-black text-lg transition-all flex items-center justify-center gap-2 shadow-xl shadow-blue-900/40 border border-blue-700/30">
    Iniciar Proyecto
    <ArrowRight className="group-hover:translate-x-2 transition-transform" />
  </a>
  
  {/* Botón Secundario - Estilo Cristal */}
  <Link to="/catalogo" className="bg-white/10 backdrop-blur text-white border-white/20 px-8 py-4 rounded-xl font-bold text-lg transition-all flex items-center justify-center gap-2 hover:bg-white hover:text-slate-950">
    <FileText size={22} className="text-blue-400" />
    Catálogo Técnico
  </Link>
</div>       
   </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce hidden md:block">
          <div className="w-1 h-12 rounded-full bg-gradient-to-b from-white to-transparent opacity-20"></div>
        </div>
      </section>

{/* Services Section */}
      <section id="servicios" className="py-24 scroll-mt-20 bg-white relative overflow-hidden text-left">
        <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23000000' fill-opacity='1'%3E%3Cpath d='M36 34v-4h-2v4h-4v2h4v4h2v-4h4v-2h-4zm0-30V0h-2v4h-4v2h4v4h2v-4h4v-2h-4zM6 34v-4H4v4H0v2h4v4h2v-4h4v-2H6zM6 4V0H4v4H0v2h4v4h2v-4h4v-2H6z'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E")` }}></div>
        
        <div className="container mx-auto px-6 relative">
          {/* Título de la sección */}
          <div className="text-center max-w-4xl mx-auto mb-16">
            <h2 className="text-sm font-bold text-blue-600 uppercase tracking-[0.2em] mb-4">Soluciones Integrales</h2>
            <p className="text-4xl md:text-5xl font-black text-slate-900 mb-6 italic">Ingeniería en Superficies</p>
            <p className="text-slate-600 max-w-2xl mx-auto mb-8 font-medium">
              Cubrimos todo el Valle de México y atendemos proyectos industriales, comerciales y residenciales en **cualquier punto de la República Mexicana**.
            </p>
            <div className="w-24 h-1.5 bg-blue-600 mx-auto rounded-full"></div>
          </div>

          {/* GRID DE SERVICIOS - Aquí es donde se alinean los 4 */}
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {services.map((service, idx) => {
              const backgrounds = [
                "/obra6.jpeg",
                "/serv-especializado.jpeg",
                "/serv-particular.png",
                "/serv-imper.jpeg"
              ];
              const bgImage = backgrounds[idx];

              return (
               <div key={idx} className="group relative bg-slate-900 rounded-3xl p-8 shadow-xl overflow-hidden min-h-[550px] flex flex-col border border-slate-800 hover:border-blue-500/50 transition-all duration-500 hover:-translate-y-2">
  
  {/* Imagen de Fondo (Se mantiene igual, solo ajustamos el degradado) */}
  <div className="absolute inset-0 z-0">
    <img src={bgImage} alt={service.title} className="w-full h-full object-cover opacity-20 group-hover:opacity-40 transition-all duration-700 grayscale group-hover:grayscale-0" />
    <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/80 to-transparent"></div>
  </div>

  <div className="relative z-10 flex flex-col h-full text-left">
    {/* Icono - Cambiamos bg-blue-600 por bg-blue-900/50 con borde azul */}
    <div className="bg-blue-900/50 border border-blue-500/30 w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg mb-8 group-hover:scale-110 group-hover:bg-blue-600 transition-all duration-500 text-blue-400 group-hover:text-white">
      {service.icon}
    </div>
    
    <h3 className="text-xl md:text-2xl font-black mb-4 uppercase text-white tracking-tighter leading-tight h-16 flex items-center italic">
      {service.title}
    </h3>

    <p className="text-slate-400 text-xs md:text-sm mb-6 leading-relaxed flex-grow">
      {service.description}
    </p>

    {/* Lista de Items - Cambiamos CheckCircle naranja por Azul */}
    <ul className="space-y-3 border-t border-white/5 pt-6 h-[160px] flex flex-col justify-start">
      {service.items.map((item, i) => (
        <li key={i} className="flex items-center gap-3 text-slate-300 text-[11px] md:text-xs font-bold uppercase tracking-widest">
          <CheckCircle2 className="text-blue-500 w-3.5 h-3.5 flex-shrink-0" />
          {item}                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Value Proposition / Geographic Coverage */}
      <section id="nosotros" className="py-24 scroll-mt-20 bg-slate-900 text-white">
        <div className="container mx-auto px-6">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="lg:w-1/2">
              <div className="relative">
                <div className="absolute -inset-4 bg-blue-600/20 rounded-2xl blur-2xl"></div>
                {/* En la parte de la tarjeta de Base de Operaciones */}
<div className="relative bg-slate-900/50 backdrop-blur-sm p-8 md:p-12 rounded-[2rem] border border-blue-900/20 shadow-2xl">
  <div className="flex items-center gap-4 mb-8">
    <div className="bg-blue-900/50 p-4 rounded-xl shadow-lg border border-blue-500/20">
      <MapPin className="w-8 h-8 text-blue-400" />
    </div>
    <div>
      <h4 className="text-2xl font-black text-white italic uppercase tracking-tighter">Base de Operaciones</h4>
      <p className="text-blue-500 font-black uppercase tracking-widest text-xs">Ixtapaluca, Estado de México</p>
    </div>
  </div>

  <div className="space-y-8">
    <div className="flex items-start gap-4">
      <Globe className="w-5 h-5 text-blue-500 mt-1" />
      <div>
        <h5 className="text-lg font-bold text-white mb-1 uppercase tracking-tighter">Alcance Nacional</h5>
        <p className="text-slate-400 text-sm">Logística preparada para cubrir proyectos en toda la República Mexicana.</p>
      </div>
    </div>
    
    <div className="flex items-start gap-4">
      <ShieldCheck className="w-5 h-5 text-blue-500 mt-1" />
      <div>
        <h5 className="text-lg font-bold text-white mb-1 uppercase tracking-tighter">Garantía Certificada</h5>
        <p className="text-slate-400 text-sm">Cada instalación cuenta con garantía por escrito de durabilidad y adherencia.</p>
      </div>
    </div>
  </div>
</div>
              </div>
            </div>

            <div className="lg:w-1/2">
              <h2 className="text-sm font-bold text-blue-500 uppercase tracking-[0.2em] mb-4">Por qué elegirnos</h2>
              <h3 className="text-4xl md:text-5xl font-black mb-8 leading-tight">
                Infraestructura y Experiencia para <span className="text-blue-500">Grandes Retos</span>
              </h3>
              <p className="text-xl text-slate-400 mb-10 leading-relaxed">
                En <span className="text-white font-bold">VelantoSI</span> no solo aplicamos resina; construimos superficies funcionales que optimizan sus procesos. Nuestra ubicación en <span className="text-blue-500 font-bold">Ixtapaluca</span> nos permite responder con agilidad a toda la zona industrial del Valle de México y movilizarnos eficientemente a cualquier punto de la República.
              </p>
              
              <div className="grid grid-cols-2 gap-8">
                <div>
                  <div className="text-5xl font-black text-white mb-1">20+</div>
                  <div className="text-blue-500 font-bold uppercase tracking-wider text-sm">Años de Exp.</div>
                </div>
                <div>
                  <div className="text-5xl font-black text-white mb-1">500k+</div>
                  <div className="text-blue-500 font-bold uppercase tracking-wider text-sm">m² Instalados</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

{/* SECCIÓN PORTAFOLIO: FOCO AUTOMÁTICO CON TEXTO INFORMATIVO (SIN BOTONES) */}
      <section id="portafolio" className="py-24 scroll-mt-20 bg-slate-50 overflow-hidden">
        <div className="container mx-auto px-6 mb-12 text-center">
          <span className="text-blue-600 font-black text-[10px] uppercase tracking-[0.4em] mb-2 block">
            proyectos ejecutados
          </span>
          <h2 className="text-3xl md:text-5xl font-black text-slate-900 tracking-tighter uppercase italic">
            galería de <span className="text-blue-600">Obra</span>
          </h2>
          <div className="w-12 h-1 bg-slate-200 mx-auto mt-4 rounded-full"></div>
        </div>

        {/* CONTENEDOR CON SNAP AUTOMÁTICO */}
        <div 
          className="flex gap-4 overflow-x-auto pb-16 px-[10%] md:px-[30%] snap-x snap-mandatory scrollbar-hide py-10"
          onScroll={(e) => {
            // Lógica para detectar el índice basado en el scroll
            const container = e.target;
            const scrollLeft = container.scrollLeft;
            const itemWidth = container.querySelector('.snap-center')?.offsetWidth + 16 || 300; 
            const index = Math.round(scrollLeft / itemWidth);
            setActiveIndex(index);
          }}
        >
          {galleryData.map((proyecto, i) => (
            <div 
              key={i} 
              className={`relative flex-none w-[75vw] md:w-[500px] h-[300px] md:h-[380px] overflow-hidden rounded-[2.5rem] shadow-2xl border transition-all duration-700 snap-center
                ${activeIndex === i 
                  ? 'border-blue-600 scale-100 opacity-100 ring-4 ring-blue-500/10' 
                  : 'border-slate-200 scale-90 opacity-40 blur-[1px]'}`}
            >
              {/* Imagen: Se aclara automáticamente si activeIndex === i */}
              <img 
                src={proyecto.img} 
                alt={proyecto.title} 
                className={`w-full h-full object-cover transition-all duration-700 
                  ${activeIndex === i ? 'scale-105' : 'scale-100'}`}
              />
              
              {/* Overlay de información: Se muestra automáticamente si activeIndex === i */}
              <div className={`absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-900/40 to-transparent flex items-end p-8 md:p-12 text-left transition-all duration-700
                ${activeIndex === i ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-10'}`}>
                
                <div className="relative z-10 w-full">
                  <p className="text-[10px] font-black text-blue-500 uppercase tracking-[0.3em] mb-2">
                    {proyecto.location}
                  </p>
                  
                  {/* Título un poco más pequeño para que sea más elegante (text-2xl) */}
                  <h4 className="text-xl md:text-2xl font-black uppercase text-white leading-tight tracking-tighter italic mb-3">
                    {proyecto.title}
                  </h4>
                  
                  {/* === NUEVO TEXTO INFORMATIVO CORTO (EN LUGAR DEL BOTÓN) === */}
                  <div className="border-t border-white/10 pt-3 mt-1">
                    <p className="text-[9px] text-slate-300 font-bold uppercase tracking-widest leading-relaxed">
                      Sistema aplicado bajo especificaciones industriales de alta resistencia. Garantía de adherencia y durabilidad certificada.
                    </p>
                  </div>
                </div>
              </div>

              {/* Borde sutil de enfoque */}
              <div className={`absolute inset-0 rounded-[2.5rem] transition-all duration-700 
                ${activeIndex === i ? 'border-2 border-blue-500/50' : 'border-0'}`}>
              </div>
            </div>
          ))}
          {/* Espaciadores laterales para que la primera y última queden al centro */}
          <div className="flex-none w-[10%] md:w-[25%]"></div>
        </div>

        {/* Indicadores de navegación sincronizados */}
        <div className="flex justify-center gap-2 items-center">
          {galleryData.map((_, i) => (
            <div 
              key={i}
              className={`transition-all duration-500 rounded-full 
                ${activeIndex === i ? 'w-10 h-1.5 bg-blue-600' : 'w-2 h-1.5 bg-slate-200'}`}
            ></div>
          ))}
        </div>
      </section>
{/* Contact Form Section */}
      <section id="contacto" className="py-24 scroll-mt-20 bg-white relative">
        <div className="container mx-auto px-6">
          <div className="max-w-6xl mx-auto bg-slate-900 rounded-3xl overflow-hidden shadow-2xl flex flex-col lg:flex-row">
            
            <div className="lg:w-2/5 bg-slate-800 p-12 text-white">
              <h3 className="text-3xl font-black mb-8">Hablemos de su próximo proyecto</h3>
              <p className="text-slate-400 mb-12 text-lg">
                Estamos listos para brindarle la mejor asesoría técnica y un presupuesto competitivo.
              </p>
              
              <div className="space-y-8">
                <div className="flex items-center gap-4">
                  <div className="bg-blue-900/30 p-3 rounded-full text-blue-400 border border-blue-500/20">
                    <Phone size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">Teléfono</p>
                    <p className="text-lg font-bold">+52 (55) 6220 1871</p>
                  </div>
                </div>
                
                <div className="flex items-center gap-4">
                  <div className="bg-blue-900/30 p-3 rounded-full text-blue-400 border border-blue-500/20">
                    <Mail size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">Email</p>
                    <p className="text-lg font-bold">kikelara12333@gmail.com</p>
                  </div>
                </div>

                <div className="flex items-center gap-4">
                  <div className="bg-blue-900/30 p-3 rounded-full text-blue-400 border border-blue-500/20">
                    <MapPin size={24} />
                  </div>
                  <div>
                    <p className="text-sm text-slate-500 font-bold uppercase tracking-wider">Sede</p>
                    <p className="text-lg font-bold">Ixtapaluca, Edo. de México</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-3/5 p-12 bg-white">
              {/* CAMBIO AQUÍ: Agregamos action y method para que envíe el correo */}
             <form action="https://formspree.io/meepokge" method="POST" className="space-y-6">
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">Nombre Completo</label>
                    <input name="Nombre" type="text" placeholder="Ej: Juan Pérez" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" required />
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">Correo Electrónico</label>
                    <input name="Email" type="email" placeholder="juan@empresa.com" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" required />
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">Tipo de Proyecto</label>
                    <select name="Tipo_de_Proyecto" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all">
                      <option>Piso Industrial (Planta/Almacén)</option>
                      <option>Cochera / Residencial</option>
                      <option>Local Comercial</option>
                      <option>Mantenimiento / Reparación</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">Ubicación (Estado/Ciudad)</label>
                    <input name="Ubicacion" type="text" placeholder="Ej: CDMX / Querétaro" className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-700 uppercase tracking-wider mb-2">Mensaje / Detalles del Proyecto</label>
                  <textarea name="Mensaje" rows="4" placeholder="Cuéntenos sobre las dimensiones y requerimientos..." className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:border-blue-500 transition-all"></textarea>
                </div>
		
<div className="flex items-start gap-3 py-4">
  <input type="checkbox" required className="mt-1 w-4 h-4 text-blue-600 rounded cursor-pointer" />
  <label className="text-xs text-slate-500 leading-tight">
    Acepto el <button type="button" onClick={() => setIsPrivacyOpen(true)} className="text-blue-500 font-bold underline transition-colors text-xs">Aviso de Privacidad</button>
  </label>
</div>

                {/* Quitamos el onSubmit={(e) => e.preventDefault()} para que el botón sí envíe */}
                <button type="submit" className="w-full bg-blue-900 hover:bg-blue-800 text-white py-4 rounded-xl font-black text-lg transition-all shadow-xl shadow-blue-900/20 flex items-center justify-center gap-3 border border-blue-700/30">
                  Enviar Solicitud de Cotización
                  <ArrowRight size={20} />
                </button>
                <p className="text-center text-slate-400 text-sm">Nos pondremos en contacto con usted en menos de 24 horas hábiles.</p>
              </form>
            </div>
          </div>
        </div>
      </section>
     {/* Footer */}
     <footer className="bg-slate-950 text-white py-16 border-t border-white/5">
  <div className="container mx-auto px-6">
    <div className="grid md:grid-cols-4 gap-12 mb-12">
      <div className="col-span-1 md:col-span-2">
        <div className="flex items-center gap-2 mb-6">
          <img src={logo} alt="Logo" className="h-20 w-auto" />
        </div>
        <p className="text-slate-500 max-w-sm mb-6 leading-relaxed">
          Empresa líder especializada en recubrimientos epóxicos de alta resistencia. Calidad que soporta el paso del tiempo y las cargas más pesadas en todo <span className="text-blue-500 font-bold">México.</span>
        </p>
      </div>
            
            <div>
              <h5 className="text-lg font-bold mb-6 border-b border-slate-800 pb-2 text-blue-500">Navegación</h5>
              <ul className="space-y-4 text-slate-400">
                <li><a href="#inicio" className="hover:text-blue-500 transition-colors">Inicio</a></li>
                <li><a href="#servicios" className="hover:text-blue-500 transition-colors">Servicios</a></li>
                <li><a href="#nosotros" className="hover:text-blue-500 transition-colors">Nosotros</a></li>
                <li><a href="#contacto" className="hover:text-blue-500 transition-colors">Contacto</a></li>
              </ul>
            </div>

            <div>
              <h5 className="text-lg font-bold mb-6 border-b border-slate-800 pb-2 text-blue-500">Operaciones</h5>
              <ul className="space-y-4 text-slate-400">
                <li className="flex justify-between"><span>Lunes - Viernes:</span> <span>8:00 - 18:00</span></li>
                <li className="flex justify-between"><span>Sábado:</span> <span>9:00 - 14:00</span></li>
                <li className="text-blue-500/80 italic mt-4 text-sm font-bold">Servicio de emergencia 24/7 disponible</li>
              </ul>
            </div>
          </div>
          
          <div className="pt-8 border-t border-slate-900 flex flex-col md:flex-row justify-between items-center gap-6">
            <p className="text-slate-500 text-[10px] uppercase tracking-widest font-bold">© 2026 GRUPO VELANTOSI | IXTAPALUCA, ESTADO DE MÉXICO</p>
            <div className="flex gap-6">
              <button 
  type="button"
  onClick={() => setIsPrivacyOpen(true)} 
  className="text-slate-500 hover:text-blue-500 transition-colors text-xs underline underline-offset-4"
>
  Aviso de Privacidad
</button>
              <a href="#" className="text-slate-500 hover:text-white transition-colors text-xs">Términos</a>
            </div>
          </div>
        </div>
      </footer>

      {/* Botón Flotante de WhatsApp */}
      <a 
        href="https://wa.me/525562201871" 
        target="_blank" 
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-[100] bg-[#25D366] text-white p-4 rounded-full shadow-2xl hover:scale-110 transition-transform flex items-center justify-center"
      >
        <Phone size={28} fill="currentColor" />
      </a>
{/* CUADRO DE AVISO DE PRIVACIDAD */}
      {isPrivacyOpen && (
        <div className="fixed inset-0 z-[110] flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-slate-950/80 backdrop-blur-sm" onClick={() => setIsPrivacyOpen(false)}></div>
          <div className="relative bg-white w-full max-w-2xl rounded-3xl p-8 md:p-12 shadow-2xl text-left">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-2xl font-black text-slate-900 tracking-tighter italic">AVISO DE PRIVACIDAD</h3>
              <button onClick={() => setIsPrivacyOpen(false)} className="text-slate-400 hover:text-blue-600"><X size={32} /></button>
            </div>
            <div className="text-slate-600 text-sm leading-relaxed space-y-4">
              <p><strong>Responsable:</strong> Enrique, bajo el nombre comercial <strong>VelantoSI</strong>.</p>
              <p><strong>Finalidad:</strong> Los datos recolectados se usarán exclusivamente para proveer cotizaciones de servicios de recubrimientos epóxicos y seguimiento comercial.</p>
              <p><strong>Derechos:</strong> Puede solicitar la eliminación de sus datos enviando un correo a: <strong>kikelara12333@gmail.com</strong></p>
            </div>
            <button onClick={() => setIsPrivacyOpen(false)} className="w-full mt-8 bg-slate-900 text-white py-4 rounded-xl font-bold hover:bg-blue-600 transition-colors">Cerrar</button>
          </div>
        </div>
      )}

    </div>
  );
};

export default App;