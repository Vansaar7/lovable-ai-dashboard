// Composant Layout principal avec sidebar et navigation
import { useState } from "react"; // Hook pour gérer l'état local
import { Outlet, useLocation } from "react-router-dom"; // Composants de routing
import { NavLink } from "@/components/NavLink"; // NavLink personnalisé pour la navigation
import { 
  Home, // Icône maison pour Dashboard
  Eye, // Icône œil pour Vision
  Code2, // Icône code pour Code
  Brain, // Icône cerveau pour Mémoire
  Clock, // Icône horloge pour Jobs
  FileText, // Icône fichier pour Logs
  Menu, // Icône menu pour le toggle mobile
  X, // Icône croix pour fermer le menu
} from "lucide-react"; // Import des icônes
import { cn } from "@/lib/utils"; // Fonction pour combiner les classes CSS
import { Button } from "@/components/ui/button"; // Composant Button de shadcn

// Définition des routes de navigation
const navItems = [
  { to: "/", icon: Home, label: "Dashboard" }, // Page d'accueil
  { to: "/vision", icon: Eye, label: "Vision" }, // Analyse de documents
  { to: "/code", icon: Code2, label: "Code" }, // Génération de code
  { to: "/memory", icon: Brain, label: "Mémoire" }, // Gestion de la mémoire
  { to: "/jobs", icon: Clock, label: "Jobs" }, // Gestion des jobs
  { to: "/logs", icon: FileText, label: "Logs" }, // Visualisation des logs
];

// Composant Layout
export function Layout() {
  const [sidebarOpen, setSidebarOpen] = useState(false); // État pour l'ouverture de la sidebar sur mobile
  const location = useLocation(); // Hook pour récupérer la route actuelle

  // Fonction pour basculer l'état de la sidebar
  const toggleSidebar = () => setSidebarOpen(!sidebarOpen);

  // Fonction pour fermer la sidebar (sur mobile après clic sur un lien)
  const closeSidebar = () => setSidebarOpen(false);

  return (
    <div className="flex min-h-screen w-full bg-background">
      {/* Overlay sombre sur mobile quand la sidebar est ouverte */}
      {sidebarOpen && (
        <div 
          className="fixed inset-0 bg-background/80 backdrop-blur-sm z-40 lg:hidden" // Visible uniquement sur mobile
          onClick={closeSidebar} // Ferme la sidebar au clic
        />
      )}

      {/* Sidebar de navigation */}
      <aside 
        className={cn(
          "fixed lg:sticky top-0 left-0 z-50 h-screen w-64", // Position fixe sur mobile, sticky sur desktop
          "bg-card border-r border-border", // Couleurs de fond et bordure
          "transform transition-transform duration-200 ease-in-out", // Animation de slide
          sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0" // Caché sur mobile, visible sur desktop
        )}
      >
        {/* En-tête de la sidebar avec titre et bouton de fermeture */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <h1 className="text-xl font-bold text-foreground">Agent Stack</h1> {/* Titre de l'app */}
          {/* Bouton de fermeture visible uniquement sur mobile */}
          <Button 
            variant="ghost" 
            size="icon" 
            className="lg:hidden" // Caché sur desktop
            onClick={closeSidebar} // Ferme la sidebar au clic
          >
            <X className="h-5 w-5" /> {/* Icône de fermeture */}
          </Button>
        </div>

        {/* Liste des liens de navigation */}
        <nav className="flex flex-col gap-2 p-4">
          {navItems.map((item) => {
            const Icon = item.icon; // Récupère l'icône du lien
            const isActive = location.pathname === item.to; // Vérifie si le lien est actif

            return (
              <NavLink
                key={item.to} // Clé unique pour React
                to={item.to} // Route vers laquelle naviguer
                onClick={closeSidebar} // Ferme la sidebar après clic (mobile)
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-lg", // Flexbox et espacements
                  "transition-colors duration-200", // Animation de transition des couleurs
                  "hover:bg-accent", // Couleur au survol
                  isActive 
                    ? "bg-primary text-primary-foreground" // Style du lien actif
                    : "text-muted-foreground" // Style du lien inactif
                )}
              >
                <Icon className="h-5 w-5" /> {/* Icône du lien */}
                <span className="font-medium">{item.label}</span> {/* Label du lien */}
              </NavLink>
            );
          })}
        </nav>
      </aside>

      {/* Zone de contenu principal */}
      <div className="flex-1 flex flex-col w-full">
        {/* Barre de navigation supérieure (mobile uniquement) */}
        <header className="sticky top-0 z-30 h-16 border-b border-border bg-card lg:hidden">
          <div className="flex items-center justify-between h-full px-4">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={toggleSidebar} // Ouvre/ferme la sidebar au clic
            >
              <Menu className="h-6 w-6" /> {/* Icône menu hamburger */}
            </Button>
            <h1 className="text-lg font-semibold">Agent Stack</h1> {/* Titre mobile */}
            <div className="w-10" /> {/* Espace vide pour centrer le titre */}
          </div>
        </header>

        {/* Contenu de la page active */}
        <main className="flex-1 overflow-auto">
          <Outlet /> {/* Affiche le composant de la route active */}
        </main>
      </div>
    </div>
  );
}
