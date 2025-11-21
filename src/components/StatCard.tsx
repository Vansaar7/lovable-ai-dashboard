// Composant de carte statistique pour le dashboard
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"; // Composants Card de shadcn
import { LucideIcon } from "lucide-react"; // Type pour les icônes Lucide
import { cn } from "@/lib/utils"; // Fonction pour combiner les classes CSS

// Props acceptées par le composant
interface StatCardProps {
  title: string; // Titre de la statistique
  value: string | number; // Valeur à afficher
  icon: LucideIcon; // Icône à afficher
  description?: string; // Description optionnelle
  variant?: "default" | "success" | "warning" | "error"; // Variante de couleur
  className?: string; // Classes CSS additionnelles
}

// Composant StatCard
export function StatCard({
  title,
  value,
  icon: Icon,
  description,
  variant = "default",
  className,
}: StatCardProps) {
  // Définit les couleurs de l'icône selon la variante
  const iconColors = {
    default: "text-primary", // Bleu primaire par défaut
    success: "text-success", // Vert pour succès
    warning: "text-warning", // Orange pour avertissement
    error: "text-destructive", // Rouge pour erreur
  };

  // Retourne la carte avec l'icône, le titre et la valeur
  return (
    <Card className={cn("hover:shadow-lg transition-shadow", className)}>
      {/* En-tête de la carte avec titre et icône */}
      <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
        <CardTitle className="text-sm font-medium">{title}</CardTitle> {/* Titre */}
        <Icon className={cn("h-5 w-5", iconColors[variant])} /> {/* Icône colorée */}
      </CardHeader>
      
      {/* Contenu de la carte avec la valeur */}
      <CardContent>
        <div className="text-2xl font-bold">{value}</div> {/* Valeur en grand */}
        {description && ( // Affiche la description si fournie
          <p className="text-xs text-muted-foreground mt-1">{description}</p>
        )}
      </CardContent>
    </Card>
  );
}
