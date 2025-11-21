// Composant de chargement (spinner) réutilisable
import { Loader2 } from "lucide-react"; // Icône de chargement animée
import { cn } from "@/lib/utils"; // Fonction pour combiner les classes CSS

// Props acceptées par le composant
interface LoadingSpinnerProps {
  size?: "sm" | "md" | "lg"; // Taille du spinner
  className?: string; // Classes CSS additionnelles
}

// Composant LoadingSpinner
export function LoadingSpinner({ size = "md", className }: LoadingSpinnerProps) {
  // Définit la taille en pixels selon le prop
  const sizeClass = {
    sm: "h-4 w-4", // Petit: 16px
    md: "h-8 w-8", // Moyen: 32px
    lg: "h-12 w-12", // Grand: 48px
  }[size];

  // Retourne l'icône de chargement avec animation de rotation
  return (
    <Loader2 
      className={cn(
        "animate-spin text-primary", // Animation de rotation + couleur primaire
        sizeClass, // Applique la taille choisie
        className // Classes additionnelles du parent
      )} 
    />
  );
}
