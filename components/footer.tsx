import { Clock } from "lucide-react";

export function Footer() {
  return (
    <footer className="bg-muted/50 border-t border-border py-8 px-4">
      <div className="container mx-auto max-w-4xl flex flex-col items-center space-y-4 text-center">
        {/* Brand */}
        <div className="flex items-center space-x-2">
          <Clock className="h-6 w-6 text-secondary" />
          <h3 className="text-lg font-bold text-foreground">Historia de la Tecnología</h3>
        </div>

        {/* Descripción */}
        <p className="text-muted-foreground text-sm max-w-xl">
          Una experiencia educativa interactiva que explora la evolución de la tecnología desde los primeros inventos hasta la era digital moderna.
        </p>

        {/* Derechos */}
        <p className="text-sm text-muted-foreground">
          © 2025 Simon Guaramaima. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
}
