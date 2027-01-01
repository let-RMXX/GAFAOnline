'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import {
  Shield,
  Users,
  Calendar,
  MapPin,
  Crosshair,
  ChevronRight,
  ChevronLeft,
  Sparkles,
  Award,
  Target,
  Mail,
  X,
  Compass
} from 'lucide-react';

// ==========================================
// ESTILOS AUTOMÁTICOS POR FUNÇÃO
// ==========================================
const ROLE_STYLES: Record<string, string> = {
  "Squad Leader": "bg-amber-500/20 text-amber-300 border-amber-500/70",
  "Assault": "bg-red-500/20 text-red-300 border-red-500/70",
  "Support": "bg-blue-500/20 text-blue-300 border-blue-500/70",
  "Marksman": "bg-emerald-500/20 text-emerald-300 border-emerald-500/70",
  "CQB Specialist": "bg-purple-500/20 text-purple-300 border-purple-500/70",
  "Comms": "bg-cyan-500/20 text-cyan-300 border-cyan-500/70",
};

interface TeamMember {
  id: number;
  callsign: string;
  number: string;
  role: string;
  weapon: string;
  ops: number;
  joined: number;
  avatar: string;
  replicaImg: string;
  loadoutImg: string;
  bio: string;
}

// ==========================================
// DADOS INDIVIDUAIS DOS OPERADORES DO G.A.F.A.
// Editar, remover ou adicionar novos operadores.
// ==========================================
const TEAM_MEMBERS: TeamMember[] = [
  {
    id: 1,
    callsign: "Bad Wolf",
    number: "G.A.F.A #01",
    role: "Squad Leader",
    weapon: "GHK G5",
    ops: 78,
    joined: 2011,
    avatar: "/operators/badwolf.jpg",
    replicaImg: "https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=600&q=80",
    loadoutImg: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80",
    bio: "Líder de esquadra e membro fundador do G.A.F.A., especialista em coordenação tática e operações Milsim em Ferreira do Alentejo."
  },
  {
    id: 2,
    callsign: "Marujo",
    number: "G.A.F.A #02",
    role: "Assault",
    weapon: "HK417",
    ops: 64,
    joined: 2011,
    avatar: "/operators/marujo.jpg",
    replicaImg: "https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=600&q=80",
    loadoutImg: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80",
    bio: "Operador de linha da frente especializado em assalto rápido e progressão em terreno aberto."
  },
  {
    id: 3,
    callsign: "POPI",
    number: "G.A.F.A #03",
    role: "Assault",
    weapon: "M4A1",
    ops: 52,
    joined: 2011,
    avatar: "/operators/popi.jpg",
    replicaImg: "https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=600&q=80",
    loadoutImg: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80",
    bio: "Fogo de supressão e apoio pesado à equipa durante avanços táticos críticos."
  },
  {
    id: 4,
    callsign: "Aires",
    number: "G.A.F.A #04",
    role: "Assault",
    weapon: "ARCTURUS M4",
    ops: 49,
    joined: 2022,
    avatar: "/operators/aires.jpg",
    replicaImg: "https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=600&q=80",
    loadoutImg: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80",
    bio: "Atirador designado de precisão, focado em reconhecimento e cobertura de longo alcance."
  },
  {
    id: 5,
    callsign: "Ventura",
    number: "G.A.F.A #05",
    role: "CQB Specialist",
    weapon: "MP7A1",
    ops: 45,
    joined: 2011,
    avatar: "/operators/ventura.jpg",
    replicaImg: "https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=600&q=80",
    loadoutImg: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80",
    bio: "Especialista em limpeza de edifícios e combate em recinto fechado (CQB)."
  },
  {
    id: 6,
    callsign: "Machado",
    number: "G.A.F.A #06",
    role: "Assault",
    weapon: "SALVO PRECISION MCX",
    ops: 52,
    joined: 2022,
    avatar: "/operators/machado.jpg",
    replicaImg: "https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=600&q=80",
    loadoutImg: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80",
    bio: "Fogo de supressão e apoio pesado à equipa durante avanços táticos críticos."
  },
  {
    id: 7,
    callsign: "Dias",
    number: "G.A.F.A #07",
    role: "Assault",
    weapon: "SALVO PRECISION MCX",
    ops: 52,
    joined: 2011,
    avatar: "/operators/dias.jpg",
    replicaImg: "https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=600&q=80",
    loadoutImg: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80",
    bio: "Fogo de supressão e apoio pesado à equipa durante avanços táticos críticos."
  },
  {
    id: 8,
    callsign: "Dores",
    number: "G.A.F.A #08",
    role: "Assault",
    weapon: "SALVO PRECISION MCX",
    ops: 52,
    joined: 2020,
    avatar: "/operators/dores.jpg",
    replicaImg: "https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=600&q=80",
    loadoutImg: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80",
    bio: "Fogo de supressão e apoio pesado à equipa durante avanços táticos críticos."
  },
  {
    id: 9,
    callsign: "Fialho",
    number: "G.A.F.A #09",
    role: "Assault",
    weapon: "SALVO PRECISION MCX",
    ops: 52,
    joined: 2021,
    avatar: "/operators/fialho.jpg",
    replicaImg: "https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=600&q=80",
    loadoutImg: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80",
    bio: "Fogo de supressão e apoio pesado à equipa durante avanços táticos críticos."
  },
  {
    id: 10,
    callsign: "Carmona",
    number: "G.A.F.A #10",
    role: "Assault",
    weapon: "SALVO PRECISION MCX",
    ops: 52,
    joined: 2021,
    avatar: "/operators/carmona.jpg",
    replicaImg: "https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=600&q=80",
    loadoutImg: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80",
    bio: "Fogo de supressão e apoio pesado à equipa durante avanços táticos críticos."
  },
  {
    id: 11,
    callsign: "Matias",
    number: "G.A.F.A #11",
    role: "Assault",
    weapon: "SALVO PRECISION MCX",
    ops: 52,
    joined: 2021,
    avatar: "/operators/matias.jpg",
    replicaImg: "https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=600&q=80",
    loadoutImg: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80",
    bio: "Fogo de supressão e apoio pesado à equipa durante avanços táticos críticos."
  },
  {
    id: 12,
    callsign: "Gamito",
    number: "G.A.F.A #12",
    role: "Assault",
    weapon: "SALVO PRECISION MCX",
    ops: 52,
    joined: 2021,
    avatar: "/operators/gamito.jpg",
    replicaImg: "https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=600&q=80",
    loadoutImg: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80",
    bio: "Fogo de supressão e apoio pesado à equipa durante avanços táticos críticos."
  },
  {
    id: 13,
    callsign: "BC13",
    number: "G.A.F.A #13",
    role: "Assault",
    weapon: "SALVO PRECISION MCX",
    ops: 52,
    joined: 2026,
    avatar: "/operators/bc13.jpg",
    replicaImg: "https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=600&q=80",
    loadoutImg: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80",
    bio: "Fogo de supressão e apoio pesado à equipa durante avanços táticos críticos."
  },
  {
    id: 14,
    callsign: "PEPE",
    number: "G.A.F.A #14",
    role: "Assault",
    weapon: "SALVO PRECISION MCX",
    ops: 52,
    joined: 2022,
    avatar: "/operators/pepe.jpg",
    replicaImg: "https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=600&q=80",
    loadoutImg: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80",
    bio: "Fogo de supressão e apoio pesado à equipa durante avanços táticos críticos."
  },
  {
    id: 15,
    callsign: "Alves",
    number: "G.A.F.A #15",
    role: "Assault",
    weapon: "SALVO PRECISION MCX",
    ops: 52,
    joined: 2026,
    avatar: "/operators/alves.jpg",
    replicaImg: "https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=600&q=80",
    loadoutImg: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80",
    bio: "Fogo de supressão e apoio pesado à equipa durante avanços táticos críticos."
  },
  {
    id: 16,
    callsign: "Guilherme",
    number: "G.A.F.A #16",
    role: "Assault",
    weapon: "SALVO PRECISION MCX",
    ops: 52,
    joined: 2026,
    avatar: "/operators/guilherme.jpg",
    replicaImg: "https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=600&q=80",
    loadoutImg: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80",
    bio: "Fogo de supressão e apoio pesado à equipa durante avanços táticos críticos."
  },
  {
    id: 17,
    callsign: "MORVAK",
    number: "G.A.F.A #17",
    role: "Assault",
    weapon: "SALVO PRECISION MCX",
    ops: 52,
    joined: 2026,
    avatar: "/operators/lino.jpg",
    replicaImg: "https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=600&q=80",
    loadoutImg: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80",
    bio: "Fogo de supressão e apoio pesado à equipa durante avanços táticos críticos."
  },
  {
    id: 18,
    callsign: "Nascimento",
    number: "G.A.F.A #18",
    role: "Assault",
    weapon: "SALVO PRECISION MCX",
    ops: 52,
    joined: 2026,
    avatar: "/operators/nascimento.jpg",
    replicaImg: "https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=600&q=80",
    loadoutImg: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80",
    bio: "Fogo de supressão e apoio pesado à equipa durante avanços táticos críticos."
  },
  {
    id: 19,
    callsign: "Pereira",
    number: "G.A.F.A #19",
    role: "Assault",
    weapon: "SALVO PRECISION MCX",
    ops: 52,
    joined: 2026,
    avatar: "/operators/pereira.jpg",
    replicaImg: "https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=600&q=80",
    loadoutImg: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80",
    bio: "Fogo de supressão e apoio pesado à equipa durante avanços táticos críticos."
  },
  {
    id: 20,
    callsign: "Eduardo",
    number: "G.A.F.A #20",
    role: "Assault",
    weapon: "SALVO PRECISION MCX",
    ops: 52,
    joined: 2026,
    avatar: "/operators/eduardo.jpg",
    replicaImg: "https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=600&q=80",
    loadoutImg: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80",
    bio: "Fogo de supressão e apoio pesado à equipa durante avanços táticos críticos."
  },
  {
    id: 21,
    callsign: "DIO",
    number: "G.A.F.A #21",
    role: "Assault",
    weapon: "SALVO PRECISION MCX",
    ops: 52,
    joined: 2026,
    avatar: "/operators/dio.jpg",
    replicaImg: "https://images.unsplash.com/photo-1595590424283-b8f17842773f?auto=format&fit=crop&w=600&q=80",
    loadoutImg: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=600&q=80",
    bio: "Fogo de supressão e apoio pesado à equipa durante avanços táticos críticos."
  }
];

const CAMPOS_JOGO = [
  {
    id: 1,
    name: "Hotel das Pincanheiras",
    location: "Ferreira do Alentejo",
    type: "Indoor / CQB / Urbano",
    desc: "CQB tático",
    img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=800&q=80"
  },
  {
    id: 2,
    name: "Ilhas da Barragem de Odivelas",
    location: "Barragem de Odivelas",
    type: "Floresta / Milsim / Open Field",
    desc: "3 ilhas com terreno arborizado de grande amplitude, ideal para patrulhamentos de longo alcance, emboscadas.",
    img: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=800&q=80"
  }
];

const EVENTS = [
  {
    id: 1,
    title: "Operação Escudo do Alentejo",
    date: "14 Outubro, 2025",
    location: "Ferreira do Alentejo",
    type: "MILSIM 24H",
    desc: "Exercício de simulação tática contínua com defesa de posições estratégicas e patrulhamento noturno.",
    img: "https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 2,
    title: "Torneio CQB Urban Assault",
    date: "28 Maio, 2025",
    location: "Beja",
    type: "Torneio Rápido",
    desc: "Confrontos de alta velocidade em recinto fechado com limpeza de salas e resgate de reféns simulados.",
    img: "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=1200&q=80"
  },
  {
    id: 3,
    title: "Treino Tático G.A.F.A. - Serra",
    date: "12 Janeiro, 2025",
    location: "Ferreira do Alentejo",
    type: "Treino Interno",
    desc: "Aprimoramento de comunicações rádio, progressão em coluna e extração sob fogo cruzado.",
    img: "https://images.unsplash.com/photo-1508614589041-895b88991e3e?auto=format&fit=crop&w=1200&q=80"
  }
];

export default function Home() {

  const [currentYear, setCurrentYear] = useState<number | null>(null);
  useEffect(() => {
    setCurrentYear(new Date().getFullYear());
  }, []);

  const [selectedMember, setSelectedMember] = useState<TeamMember | null>(null);
  const [activeEventIndex, setActiveEventIndex] = useState(0);

  const teamCarouselRef = useRef<HTMLDivElement>(null);
  const [isMouseDown, setIsMouseDown] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeftState, setScrollLeftState] = useState(0);

  const scrollToSection = (e: React.MouseEvent<HTMLAnchorElement>, id: string) => {
    e.preventDefault();
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!teamCarouselRef.current) return;
    setIsMouseDown(true);
    setStartX(e.pageX - teamCarouselRef.current.offsetLeft);
    setScrollLeftState(teamCarouselRef.current.scrollLeft);
  };

  const handleMouseLeave = () => setIsMouseDown(false);
  const handleMouseUp = () => setIsMouseDown(false);

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isMouseDown || !teamCarouselRef.current) return;
    const x = e.pageX - teamCarouselRef.current.offsetLeft;
    const walk = (x - startX) * 1.8;
    teamCarouselRef.current.scrollLeft = scrollLeftState - walk;
  };

  const scrollTeam = (direction: 'left' | 'right') => {
    if (teamCarouselRef.current) {
      const scrollAmount = 340;
      teamCarouselRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="min-h-screen bg-[#0F1012] text-gray-100 font-sans selection:bg-amber-500 selection:text-black">

      {/* NAVBAR */}
      <nav className="fixed top-0 left-0 right-0 z-50 bg-[#121418]/95 backdrop-blur-md border-b-2 border-amber-500/40 shadow-[0_4px_25px_rgba(0,0,0,0.9)]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 grid grid-cols-[1fr_auto] md:grid-cols-[1fr_auto_1fr] items-center gap-4">
          {/* Left: Logo */}
          <div className="flex items-center space-x-4 justify-self-start">
            <div className="w-12 h-12 rounded-full border-2 border-amber-400 overflow-hidden relative shadow-[0_0_15px_rgba(245,158,11,0.5)] shrink-0">
              <Image src="/logo.png" alt="Logo G.A.F.A." fill className="object-cover" />
            </div>
            <div>
              <span className="text-xl font-black tracking-widest text-white block leading-none">
                G.A.F.A.
              </span>
              <span className="text-[10px] text-amber-400 font-bold tracking-wider uppercase">
                Airsoft Ferreira do Alentejo
              </span>
            </div>
          </div>

          {/* Center: Links */}
          <div className="hidden md:flex items-center justify-center space-x-8 text-sm font-semibold tracking-wider whitespace-nowrap">
            <a href="#sobre" onClick={(e) => scrollToSection(e, 'sobre')} className="hover:text-amber-400 transition-colors uppercase cursor-pointer">Sobre</a>
            <a href="#equipa" onClick={(e) => scrollToSection(e, 'equipa')} className="hover:text-amber-400 transition-colors uppercase cursor-pointer">Equipa ({TEAM_MEMBERS.length})</a>
            <a href="#campos" onClick={(e) => scrollToSection(e, 'campos')} className="hover:text-amber-400 transition-colors uppercase cursor-pointer">Campos</a>
            <a href="#eventos" onClick={(e) => scrollToSection(e, 'eventos')} className="hover:text-amber-400 transition-colors uppercase cursor-pointer">Eventos</a>
            <a href="#contactos" onClick={(e) => scrollToSection(e, 'contactos')} className="hover:text-amber-400 transition-colors uppercase cursor-pointer">Contactos</a>
          </div>

          {/* Right: CTA */}
          <div className="justify-self-end">
            <a
              href="#contactos"
              onClick={(e) => scrollToSection(e, 'contactos')}
              className="inline-block px-5 py-2.5 bg-gradient-to-r from-amber-600 to-yellow-500 hover:from-amber-500 hover:to-yellow-400 text-black font-extrabold text-xs tracking-wider uppercase rounded border-[2px] border-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.5)] hover:shadow-[0_0_35px_rgba(245,158,11,0.8)] transition-all cursor-pointer whitespace-nowrap"
            >
              Contactos
            </a>
          </div>
        </div>
      </nav>

      {/* HERO SECTION */}
      <section id="sobre" className="relative pt-32 pb-20 md:pt-44 md:pb-32 overflow-hidden flex items-center justify-center">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-amber-900/30 via-[#0F1012] to-[#0F1012]" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <div className="inline-flex items-center space-x-2 px-4 py-1.5 rounded-full bg-amber-500/10 border-2 border-amber-500/50 shadow-[0_0_20px_rgba(245,158,11,0.4)] mb-6">
            <Sparkles className="w-4 h-4 text-amber-400" />
            <span className="text-xs font-bold text-amber-400 uppercase tracking-widest">Fundados em 2011 • Ferreira do Alentejo</span>
          </div>

          <div className="flex justify-center mb-6">
            <div className="w-40 h-40 md:w-52 md:h-52 rounded-full border-[4px] border-amber-400 relative overflow-hidden shadow-[0_0_40px_rgba(245,158,11,0.6)] bg-black">
              <Image src="/logo.png" alt="Logo G.A.F.A." fill className="object-cover" priority />
            </div>
          </div>

          <h1 className="text-4xl md:text-7xl font-black tracking-wider uppercase text-white mb-4">
            Grupo de Airsoft de <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-500 drop-shadow-[0_0_30px_rgba(245,158,11,0.6)]">
              Ferreira do Alentejo
            </span>
          </h1>

          <p className="max-w-2xl mx-auto text-gray-400 text-base md:text-lg mb-8 font-medium">
            Rigor, camaradagem e estratégia no coração do Alentejo. Equipa com {TEAM_MEMBERS.length} operadores ativos.
          </p>

          <div className="flex flex-wrap justify-center gap-4">
            <a
              href="#equipa"
              onClick={(e) => scrollToSection(e, 'equipa')}
              className="px-8 py-4 bg-amber-500 hover:bg-amber-400 text-black font-black uppercase tracking-wider text-sm rounded border-[3px] border-amber-300 shadow-[0_0_30px_rgba(245,158,11,0.6)] hover:shadow-[0_0_50px_rgba(245,158,11,0.9)] transition-all transform hover:-translate-y-1 cursor-pointer"
            >
              Operadores ({TEAM_MEMBERS.length} Integrantes)
            </a>
            <a
              href="#eventos"
              onClick={(e) => scrollToSection(e, 'eventos')}
              className="px-8 py-4 bg-zinc-900/90 hover:bg-zinc-800 text-amber-400 font-black uppercase tracking-wider text-sm rounded border-[3px] border-amber-500/60 hover:border-amber-400 shadow-[0_0_25px_rgba(245,158,11,0.3)] transition-all cursor-pointer"
            >
              Galeria de Eventos
            </a>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto mt-16">
            {[
              { label: "Operadores", val: TEAM_MEMBERS.length.toString(), icon: Users },
              { label: "Fundação", val: "2011", icon: Award },
              { label: "Operações", val: "+120", icon: Target },
              { label: "Base", val: "F. Alentejo", icon: MapPin }
            ].map((stat, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-zinc-900/85 border-[3px] border-amber-500/40 shadow-[0_0_20px_rgba(0,0,0,0.6)] hover:border-amber-400 hover:shadow-[0_0_35px_rgba(245,158,11,0.5)] transition-all">
                <stat.icon className="w-6 h-6 text-amber-400 mx-auto mb-2" />
                <div className="text-2xl font-black text-white">{stat.val}</div>
                <div className="text-xs text-gray-400 uppercase font-semibold">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CARROSSEL EQUIPA */}
      <section id="equipa" className="py-20 bg-[#121418] border-y-2 border-amber-500/30 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-8 flex flex-col md:flex-row md:items-end justify-between">
          <div>
            <div className="flex items-center space-x-2 text-amber-400 font-bold uppercase text-xs tracking-widest mb-2">
              <Crosshair className="w-4 h-4" />
              <span>Operadores G.A.F.A</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black uppercase text-white">
              A Nossa Equipa <span className="text-amber-400">({TEAM_MEMBERS.length} Integrantes)</span>
            </h2>
          </div>

          <div className="flex items-center space-x-4 mt-4 md:mt-0">
            <span className="text-xs text-amber-400 font-semibold hidden sm:inline-block">
              ← Clica e arrasta para navegar →
            </span>
            <div className="flex space-x-2">
              <button
                onClick={() => scrollTeam('left')}
                className="p-3 rounded-full bg-zinc-900 border-[2px] border-amber-500/50 text-amber-400 hover:bg-amber-400 hover:text-black hover:border-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={() => scrollTeam('right')}
                className="p-3 rounded-full bg-zinc-900 border-[2px] border-amber-500/50 text-amber-400 hover:bg-amber-400 hover:text-black hover:border-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </div>

        {/* CONTAINER DO CARROSSEL */}
        <div
          ref={teamCarouselRef}
          onMouseDown={handleMouseDown}
          onMouseLeave={handleMouseLeave}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          className={`flex space-x-6 overflow-x-auto px-12 md:px-20 py-24 -my-24 select-none ${isMouseDown ? 'cursor-grabbing' : 'cursor-grab'
            }`}
          style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
        >
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.id}
              onClick={() => {
                if (!isMouseDown) setSelectedMember(member);
              }}
              className="flex-none w-72 md:w-80 h-[420px] relative group cursor-pointer transition-transform duration-300 ease-out hover:scale-[1.05] hover:z-20"
            >
              {/* GLOW EXTERNO (não é cortado por overflow-hidden do card) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-4 rounded-3xl bg-amber-500/25 blur-2xl opacity-60 group-hover:opacity-100 group-hover:bg-amber-400/45 transition-all duration-300"
              />

              {/* CARD ORIGINAL */}
              <div className="relative w-full h-full bg-zinc-900 rounded-2xl border-[4px] border-amber-500 p-6 overflow-hidden group-hover:border-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.25)] group-hover:shadow-[0_0_70px_rgba(245,158,11,0.85)] transition-all duration-300 flex flex-col justify-between">
                {/* IMAGEM DE FUNDO DO CARD */}
                <div className="absolute inset-0 z-0">
                  <img
                    src={member.avatar}
                    alt={member.callsign}
                    className="w-full h-full object-cover pointer-events-none filter brightness-100 group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0" />
                </div>

                {/* TOPO DO CARD */}
                <div className="relative z-10 flex justify-between items-start">
                  <span className="text-xs font-mono font-bold text-amber-300 bg-black/60 backdrop-blur-md px-2.5 py-1 rounded border border-amber-400/50 shadow">
                    {member.number}
                  </span>
                  <span
                    className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded border backdrop-blur-md shadow ${ROLE_STYLES[member.role] || 'bg-amber-500/20 text-amber-300 border-amber-500/70'
                      }`}
                  >
                    {member.role}
                  </span>
                </div>

                {/* CONTEÚDO INFERIOR DO CARD */}
                <div className="relative z-10 text-center">
                  <h3 className="text-2xl font-black text-white uppercase tracking-wider group-hover:text-amber-300 transition-colors drop-shadow-md">
                    {member.callsign}
                  </h3>
                  <p className="text-xs font-semibold text-amber-400/90 mb-3 drop-shadow">
                    {member.weapon}
                  </p>

                  <div className="border-t border-amber-500/30 pt-3 flex justify-between text-xs text-gray-300 bg-black/40 backdrop-blur-sm px-3 py-2 rounded-lg mb-4">
                    <span>
                      Ops: <strong className="text-white">{member.ops}</strong>
                    </span>
                    <span>
                      Desde: <strong className="text-white">{member.joined}</strong>
                    </span>
                  </div>

                  <button className="w-full py-2.5 bg-amber-500 hover:bg-amber-400 text-white text-xs font-black uppercase rounded border-[2px] border-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.6)] transition-all">
                    Ver Ficha do Operador
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECÇÃO: CAMPOS DE JOGO */}
      <section id="campos" className="py-20 bg-[#0F1012] border-b-2 border-amber-500/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-12">
            <div className="flex items-center space-x-2 text-amber-400 font-bold uppercase text-xs tracking-widest mb-2">
              <Compass className="w-4 h-4" />
              <span>Zonas de Operações</span>
            </div>
            <h2 className="text-3xl md:text-4xl font-black uppercase text-white">
              Campos de Jogo do G.A.F.A.
            </h2>
            <p className="text-gray-400 text-sm mt-2">
              Conhece os recintos oficiais e zonas de treino onde organizamos os nossos jogos e simulações táticas.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {CAMPOS_JOGO.map((campo) => (
              <div key={campo.id} className="bg-zinc-900 rounded-2xl border-[3px] border-amber-500/50 overflow-hidden shadow-[0_0_30px_rgba(0,0,0,0.8)] hover:border-amber-400 hover:shadow-[0_0_40px_rgba(245,158,11,0.4)] transition-all">
                <div className="h-56 relative overflow-hidden">
                  <img src={campo.img} alt={campo.name} className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-500" />
                  <span className="absolute top-4 left-4 bg-amber-500 text-black text-xs font-black uppercase px-3 py-1 rounded shadow">
                    {campo.type}
                  </span>
                </div>
                <div className="p-6">
                  <div className="flex items-center text-xs text-amber-400 mb-2 font-semibold">
                    <MapPin className="w-4 h-4 mr-1" /> {campo.location}
                  </div>
                  <h3 className="text-xl font-black uppercase text-white mb-2">{campo.name}</h3>
                  <p className="text-gray-400 text-xs leading-relaxed">{campo.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CARROSSEL EVENTOS */}
      <section id="eventos" className="py-20 bg-[#121418]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
            <div>
              <div className="flex items-center space-x-2 text-amber-400 font-bold uppercase text-xs tracking-widest mb-2">
                <Calendar className="w-4 h-4" />
                <span>Missões & Treinos</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-black uppercase text-white">
                Galeria de Eventos
              </h2>
            </div>

            <div className="flex space-x-3 mt-4 md:mt-0">
              <button
                onClick={() => setActiveEventIndex(prev => prev === 0 ? EVENTS.length - 1 : prev - 1)}
                className="p-3 rounded-full bg-zinc-900 border-[2px] border-amber-500/50 text-amber-400 hover:bg-amber-400 hover:text-black hover:border-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all"
              >
                <ChevronLeft className="w-6 h-6" />
              </button>
              <button
                onClick={() => setActiveEventIndex(prev => prev === EVENTS.length - 1 ? 0 : prev + 1)}
                className="p-3 rounded-full bg-zinc-900 border-[2px] border-amber-500/50 text-amber-400 hover:bg-amber-400 hover:text-black hover:border-amber-300 shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all"
              >
                <ChevronRight className="w-6 h-6" />
              </button>
            </div>
          </div>

          <div className="bg-zinc-900 rounded-3xl border-[4px] border-amber-500/60 overflow-hidden shadow-[0_0_50px_rgba(0,0,0,0.9)] grid grid-cols-1 lg:grid-cols-2">
            <div className="h-72 lg:h-auto relative overflow-hidden">
              <img
                src={EVENTS[activeEventIndex].img}
                alt={EVENTS[activeEventIndex].title}
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700"
              />
              <div className="absolute top-4 left-4 bg-amber-500 text-black text-xs font-black px-3 py-1 uppercase rounded shadow-lg border border-amber-300">
                {EVENTS[activeEventIndex].type}
              </div>
            </div>

            <div className="p-8 md:p-12 flex flex-col justify-between">
              <div>
                <div className="flex items-center space-x-4 text-xs font-semibold text-amber-400 mb-4">
                  <span className="flex items-center"><Calendar className="w-4 h-4 mr-1" /> {EVENTS[activeEventIndex].date}</span>
                  <span className="flex items-center"><MapPin className="w-4 h-4 mr-1" /> {EVENTS[activeEventIndex].location}</span>
                </div>
                <h3 className="text-2xl md:text-3xl font-black text-white uppercase mb-4">
                  {EVENTS[activeEventIndex].title}
                </h3>
                <p className="text-gray-400 leading-relaxed text-sm md:text-base">
                  {EVENTS[activeEventIndex].desc}
                </p>
              </div>

              <div className="mt-8 flex items-center justify-between border-t border-zinc-800 pt-6">
                <span className="text-xs text-gray-500 font-mono">Evento {activeEventIndex + 1} de {EVENTS.length}</span>
                <div className="flex space-x-2">
                  {EVENTS.map((_, i) => (
                    <button
                      key={i}
                      onClick={() => setActiveEventIndex(i)}
                      className={`h-2.5 rounded-full transition-all ${i === activeEventIndex ? 'w-8 bg-amber-400 shadow-[0_0_12px_rgba(245,158,11,0.9)]' : 'w-2 bg-zinc-700'}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer id="contactos" className="w-full bg-[#090A0C] border-t-2 border-amber-500/40 pt-16 pb-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
          <div className="flex flex-col md:flex-row md:justify-center md:items-start gap-12">
            {/* Column 1 */}
            <div className="w-full md:w-1/3 max-w-sm flex flex-col items-center text-center">
              <div className="flex items-center justify-center space-x-3 mb-4">
                <div className="w-10 h-10 rounded-full border-2 border-amber-400 relative overflow-hidden shrink-0">
                  <Image src="/logo.png" alt="Logo" fill className="object-cover" />
                </div>
                <span className="text-xl font-black text-white tracking-widest">G.A.F.A.</span>
              </div>
              <p className="text-xs text-gray-400 leading-relaxed">
                Grupo de Airsoft de Ferreira do Alentejo. Promovemos o fair-play, disciplina e a modalidade em Portugal.
              </p>
            </div>

            {/* Column 2 */}
            <div className="w-full md:w-1/3 max-w-sm flex flex-col items-center text-center">
              <h4 className="text-sm font-black text-amber-400 uppercase tracking-widest mb-4">Localização & Sede</h4>
              <ul className="space-y-3 text-xs text-gray-400 flex flex-col items-center">
                <li className="flex items-center justify-center">
                  <MapPin className="w-4 h-4 text-amber-400 mr-2 shrink-0" /> Ferreira do Alentejo, Portugal
                </li>
                <li className="flex items-center justify-center">
                  <Mail className="w-4 h-4 text-amber-400 mr-2 shrink-0" /> gafa2011.fa@gmail.com
                </li>
              </ul>
            </div>

            {/* Column 3 */}
            <div className="w-full md:w-1/3 max-w-sm flex flex-col items-center text-center">
              <h4 className="text-sm font-black text-amber-400 uppercase tracking-widest mb-4">Redes Sociais</h4>
              <div className="flex space-x-4 justify-center">
                <a
                  href="https://www.instagram.com/g.a.f.a.2011"
                  className="p-3 bg-zinc-900 rounded-lg border-[2px] border-amber-500/50 text-amber-400 hover:bg-amber-400 hover:text-black shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a
                  href="https://www.facebook.com/share/1C3DMRLG5Y/?mibextid=wwXIfr"
                  className="p-3 bg-zinc-900 rounded-lg border-[2px] border-amber-500/50 text-amber-400 hover:bg-amber-400 hover:text-black shadow-[0_0_20px_rgba(245,158,11,0.4)] transition-all"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-zinc-900 pt-8 text-center text-xs text-gray-600">
          © {currentYear ?? ''} G.A.F.A. - Grupo de Airsoft de Ferreira do Alentejo. Todos os direitos reservados.
        </div>
      </footer>

      {/* MODAL DETALHADA DO OPERADOR */}
      {selectedMember && (
        <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto">
          <div className="bg-zinc-900 border-[4px] border-amber-400 rounded-2xl max-w-2xl w-full p-6 md:p-8 relative shadow-[0_0_60px_rgba(245,158,11,0.7)] my-8">
            <button
              onClick={() => setSelectedMember(null)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white p-1"
            >
              <X className="w-6 h-6" />
            </button>

            <div className="flex flex-col sm:flex-row items-center sm:items-start space-y-4 sm:space-y-0 sm:space-x-6 mb-6">
              <div className="w-24 h-24 rounded-full bg-zinc-800 border-[3px] border-amber-400 overflow-hidden relative shadow-[0_0_20px_rgba(245,158,11,0.5)] flex-shrink-0">
                <img src={selectedMember.avatar} alt={selectedMember.callsign} className="w-full h-full object-cover" />
              </div>
              <div className="text-center sm:text-left">
                <span className="text-xs font-mono text-amber-300 font-bold">{selectedMember.number}</span>
                <h3 className="text-2xl md:text-3xl font-black text-white uppercase">{selectedMember.callsign}</h3>
                <span className={`text-[10px] font-bold uppercase px-2.5 py-1 rounded border inline-block mt-2 ${ROLE_STYLES[selectedMember.role] || "bg-amber-500/20 text-amber-300 border-amber-500/70"}`}>
                  {selectedMember.role}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-3 text-xs bg-zinc-950 p-4 rounded-xl border border-zinc-800 mb-6 text-center">
              <div>
                <span className="text-gray-400 block mb-1">Arma Principal</span>
                <strong className="text-white uppercase">{selectedMember.weapon}</strong>
              </div>
              <div>
                <span className="text-gray-400 block mb-1">Operações</span>
                <strong className="text-white">{selectedMember.ops}</strong>
              </div>
              <div>
                <span className="text-gray-400 block mb-1">Admissão</span>
                <strong className="text-white">{selectedMember.joined}</strong>
              </div>
            </div>

            <div className="mb-6">
              <h4 className="text-xs font-black text-amber-400 uppercase tracking-widest mb-3">Arsenal & Loadout Tático Individual</h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800">
                  <span className="text-[11px] text-gray-400 block mb-2 font-bold uppercase">Réplica Principal</span>
                  <div className="h-36 rounded-lg overflow-hidden border border-zinc-800 relative">
                    <img src={selectedMember.replicaImg} alt="Réplica" className="w-full h-full object-cover" />
                  </div>
                </div>
                <div className="bg-zinc-950 p-3 rounded-xl border border-zinc-800">
                  <span className="text-[11px] text-gray-400 block mb-2 font-bold uppercase">Loadout / Equipamento</span>
                  <div className="h-36 rounded-lg overflow-hidden border border-zinc-800 relative">
                    <img src={selectedMember.loadoutImg} alt="Loadout" className="w-full h-full object-cover" />
                  </div>
                </div>
              </div>
            </div>

            <p className="text-xs text-gray-300 leading-relaxed mb-6 bg-zinc-950/60 p-4 rounded-xl border border-zinc-800/80">
              {selectedMember.bio}
            </p>

            <button
              onClick={() => setSelectedMember(null)}
              className="w-full py-3 bg-amber-500 text-black font-extrabold uppercase rounded text-xs shadow-[0_0_25px_rgba(245,158,11,0.6)] hover:bg-amber-400 transition-all"
            >
              Fechar Ficha
            </button>
          </div>
        </div>
      )}

    </div>
  );
}