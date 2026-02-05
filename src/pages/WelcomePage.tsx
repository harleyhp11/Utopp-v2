import { useNavigate } from "react-router-dom";
import React from "react";
import { Button } from "@/components/ui/button";

export default function WelcomePage() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen flex flex-col items-center justify-between p-6 relative overflow-hidden">
      {/* Background image - University campus */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1562774053-701939374585?w=800&q=80')`,
        }}
      />
      {/* Gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-[#4F46E5]/80 via-[#6366F1]/70 to-[#8B5CF6]/90" />
      {/* Additional decorative overlay */}
      <div className="absolute inset-0 overflow-hidden">
        {/* Large blurred circles */}
        <div className="absolute -top-20 -left-20 w-64 h-64 bg-purple-400/20 rounded-full blur-3xl" />
        <div className="absolute top-1/4 -right-20 w-80 h-80 bg-indigo-400/15 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -left-10 w-72 h-72 bg-violet-500/15 rounded-full blur-3xl" />
        <div className="absolute -bottom-20 right-10 w-64 h-64 bg-purple-300/15 rounded-full blur-3xl" />

        {/* Diagonal decorative lines */}
        <div className="absolute inset-0 opacity-15">
          <div className="absolute top-32 right-8 w-48 h-0.5 bg-white rotate-45" />
          <div className="absolute top-44 right-16 w-36 h-0.5 bg-white rotate-45" />
          <div className="absolute top-56 right-12 w-24 h-0.5 bg-white rotate-45" />
          <div className="absolute bottom-48 left-8 w-40 h-0.5 bg-white rotate-45" />
          <div className="absolute bottom-36 left-16 w-28 h-0.5 bg-white rotate-45" />
        </div>
      </div>
      {/* Top spacer */}
      <div className="flex-1" />
      {/* Main content */}
      <div className="w-full max-w-md relative z-10 flex flex-col items-center animate-in fade-in slide-in-from-bottom-4 duration-700">
        {/* Logo */}
        <div className="w-32 h-32 rounded-3xl overflow-hidden shadow-2xl mb-6 ring-4 ring-white/30 bg-white/10 backdrop-blur-sm">
          <img
            src="/images/tempo-image-20251218T034846856Z.png"
            alt="Utopp"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Brand name */}
        <h1 className="text-4xl font-bold text-white mb-3 tracking-tight drop-shadow-lg">
          Utopp
        </h1>

        {/* Tagline */}
        <p className="text-white text-lg text-center mb-2 font-medium drop-shadow-md">
          Descubre lo que pasa en tu universidad
        </p>
        <p className="text-white/80 text-sm text-center max-w-xs drop-shadow">
          Eventos, comunidad y oportunidades personalizadas para ti
        </p>
      </div>
      {/* Bottom spacer */}
      <div className="flex-1" />
      {/* CTA Section */}
      <div className="w-full max-w-md relative z-10 space-y-4 pb-8 animate-in fade-in slide-in-from-bottom-6 duration-700 delay-200">
        {/* Primary CTA */}
        <Button
          onClick={() => navigate("/login")}
          className="w-full h-16 bg-white hover:bg-white/95 text-[#4F46E5] font-bold text-lg rounded-2xl shadow-2xl shadow-black/30 transition-all duration-300 hover:scale-[1.02] active:scale-[0.98]"
        >
          Comenzar
        </Button>

        {/* Secondary link */}
        <button
          onClick={() => navigate("/login")}
          className="w-full text-center text-white/90 hover:text-white text-sm font-medium transition-colors duration-200 drop-shadow"
        >
          Ya tengo una cuenta
        </button>
      </div>
    </div>
  );
}
