"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Menu, X, Cpu, Calendar, Cog, Zap, Laptop, Globe, Bot } from "lucide-react";

export function Header() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const pathname = usePathname(); // <-- Detecta la ruta actual

  const navigationItems = [
    { href: "/timeline", label: "Línea de Tiempo", icon: Calendar },
    { href: "/mecanicos", label: "Inventos Mecánicos", icon: Cog },
    { href: "/electronica", label: "Era Electrónica", icon: Zap },
    { href: "/transistor", label: "Revolución Transistor", icon: Laptop },
    { href: "/internet", label: "Era Internet", icon: Globe },
    { href: "/futuro", label: "Futuro Digital", icon: Bot },
  ];

  return (
    <header className="sticky top-0 z-50 bg-background/80 backdrop-blur-xl border-b border-border/50 shadow-sm">
      <div className="container mx-auto px-4 py-4 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center space-x-3 group">
          <div className="relative">
            <div className="absolute inset-0 bg-gradient-to-r from-primary to-secondary rounded-xl blur-sm opacity-75 group-hover:opacity-100 transition-opacity"></div>
            <div className="relative p-3 bg-gradient-to-r from-primary to-secondary rounded-xl shadow-lg">
              <Cpu className="h-6 w-6 text-white" />
            </div>
          </div>
          <div>
            <h1 className="text-xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">
              Historia Tecnológica
            </h1>
            <p className="text-xs text-muted-foreground">Explorando la evolución digital</p>
          </div>
        </Link>

        {/* Desktop Navbar */}
        <nav className="hidden lg:flex items-center gap-4">
          {navigationItems.map((item) => {
            const isActive = pathname === item.href; // <-- activo según ruta
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200 gap-2 ${
                  isActive
                    ? "bg-muted text-foreground"
                    : "text-muted-foreground hover:text-foreground hover:bg-muted"
                }`}
              >
                <item.icon className="h-5 w-5" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Mobile Menu Button */}
        <Button
          variant="ghost"
          size="icon"
          className="lg:hidden hover:bg-muted"
          onClick={() => setIsMenuOpen(!isMenuOpen)}
        >
          {isMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </Button>
      </div>

      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className="lg:hidden w-full bg-background z-50 border-t border-border/50 shadow-md animate-slide-down">
          <nav className="flex flex-col gap-2 px-4 py-4">
            {navigationItems.map((item) => {
              const isActive = pathname === item.href; // <-- activo según ruta
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setIsMenuOpen(false)}
                  className={`flex items-center p-4 rounded-xl transition-all duration-200 group border border-border/50 gap-3 ${
                    isActive
                      ? "bg-muted text-foreground"
                      : "bg-card hover:bg-muted text-foreground"
                  }`}
                >
                  <item.icon className="h-5 w-5 text-secondary" />
                  <span className="font-semibold">{item.label}</span>
                </Link>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
