import React from 'react';
import { Phone, Clock, ShieldCheck, MapPin } from 'lucide-react';
import WhatsAppIcon from './WhatsAppIcon';
import { businessInfo } from '../data/content';

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden bg-[#07080a] pt-16 lg:pt-0"
    >
      {/* Mobile hero image */}
      <div className="relative aspect-[16/10] w-full overflow-hidden lg:hidden">
        <img
          src="/images/baruck-fotos-03.jpeg"
          alt={`Caminhão guincho em atendimento na estrada em ${businessInfo.cityState}`}
          className="h-full w-full object-cover object-[58%_center]"
          loading="eager"
        />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#07080a] via-[#07080a]/70 to-transparent" />
        <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#07080a]/70 to-transparent" />
      </div>

      {/* Desktop background image */}
      <div className="absolute inset-0 hidden lg:block">
        <img
          src="/images/baruck-fotos-03.jpeg"
          alt=""
          className="h-full w-full object-cover object-[68%_center]"
          loading="eager"
          aria-hidden="true"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#07080a] via-[#07080a]/85 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-t from-[#07080a] via-transparent to-[#07080a]/70" />
        <div className="absolute bottom-0 left-0 h-72 w-72 rounded-full bg-red-600/20 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-4 pb-14 pt-5 sm:px-6 sm:pb-16 lg:flex lg:min-h-[720px] lg:items-center lg:px-8 lg:pb-24 lg:pt-32">
        <div className="max-w-2xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#E51920]/40 bg-[#E51920]/10 px-3.5 py-1.5">
            <span className="h-2 w-2 animate-pulse rounded-full bg-[#E51920]" />
            <span className="text-[10px] font-bold uppercase tracking-[0.16em] text-red-200 sm:text-xs">
              Atendimento 24 horas • {businessInfo.cityState}
            </span>
          </div>

          <h1 className="font-['Montserrat',sans-serif] text-[34px] font-black leading-[1.06] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Guincho 24 Horas na{' '}
            <span className="text-[#E51920]">{businessInfo.city}</span>
          </h1>

          <p className="mt-5 max-w-xl text-sm leading-relaxed text-neutral-200 sm:text-base lg:text-lg">
            Atendimento rápido e seguro para carros, motos e utilitários na Taquara,
            Jacarepaguá e região. Solicite seu orçamento pelo WhatsApp.
          </p>

          <div className="mt-7 flex flex-col gap-3 sm:flex-row">
            <a
              href={businessInfo.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#22C55E] px-6 py-3.5 text-sm font-bold text-white shadow-xl shadow-emerald-950/50 transition-all hover:bg-[#16A34A] hover:shadow-emerald-600/30 active:scale-[0.98] sm:text-base"
            >
              <WhatsAppIcon className="h-5 w-5 text-white transition-transform group-hover:scale-110" />
              <span>Chamar no WhatsApp</span>
            </a>

            <a
              href={businessInfo.phoneCallUrl}
              className="group inline-flex items-center justify-center gap-2.5 rounded-xl bg-[#E51920] px-6 py-3.5 text-white shadow-xl shadow-red-950/50 transition-all hover:bg-[#c91218] hover:shadow-red-600/30 active:scale-[0.98]"
            >
              <Phone className="h-5 w-5 fill-white transition-transform group-hover:rotate-12" />
              <span className="text-left leading-tight">
                <span className="block text-[10px] font-bold uppercase tracking-wide text-red-100">
                  Ligar agora
                </span>
                <span className="block font-['Montserrat',sans-serif] text-sm font-black sm:text-base">
                  {businessInfo.phoneDisplay}
                </span>
              </span>
            </a>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-semibold text-neutral-200 sm:text-sm">
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-4 w-4 text-[#E51920]" />
              24 horas
            </span>
            <span className="inline-flex items-center gap-1.5">
              <ShieldCheck className="h-4 w-4 text-[#E51920]" />
              Profissionais especializados
            </span>
            <span className="inline-flex items-center gap-1.5">
              <MapPin className="h-4 w-4 text-[#E51920]" />
              Cobertura regional
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
