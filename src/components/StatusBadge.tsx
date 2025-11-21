// Composant badge pour afficher un statut (succès, erreur, info, etc.)
import { cn } from "@/lib/utils"; // Fonction pour combiner les classes CSS
import { Badge } from "@/components/ui/badge"; // Composant Badge de shadcn

// Props acceptées par le composant
interface StatusBadgeProps {
  status: "success" | "error" | "warning" | "info" | "active" | "completed" | "failed"; // Type de statut
  children: React.ReactNode; // Contenu du badge (texte)
  className?: string; // Classes CSS additionnelles
}

// Composant StatusBadge
export function StatusBadge({ status, children, className }: StatusBadgeProps) {
  // Définit les classes CSS selon le type de statut
  const variantClasses = {
    success: "bg-success/20 text-success-foreground border-success/50", // Vert pour succès
    error: "bg-destructive/20 text-destructive-foreground border-destructive/50", // Rouge pour erreur
    warning: "bg-warning/20 text-warning-foreground border-warning/50", // Orange pour avertissement
    info: "bg-info/20 text-info-foreground border-info/50", // Bleu pour info
    active: "bg-primary/20 text-primary-foreground border-primary/50", // Bleu primaire pour actif
    completed: "bg-success/20 text-success-foreground border-success/50", // Vert pour complété
    failed: "bg-destructive/20 text-destructive-foreground border-destructive/50", // Rouge pour échoué
  };

  // Retourne le badge avec les bonnes couleurs
  return (
    <Badge 
      className={cn(
        "border", // Bordure visible
        variantClasses[status], // Applique les couleurs du statut
        className // Classes additionnelles du parent
      )}
    >
      {children} {/* Affiche le texte du badge */}
    </Badge>
  );
}
