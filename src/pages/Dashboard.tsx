// Page Dashboard - Vue d'ensemble de l'état du système
import { useEffect, useState } from "react"; // Hooks React
import { useNavigate } from "react-router-dom"; // Hook pour la navigation
import { toast } from "sonner"; // Notifications toast
import { getHealth } from "@/lib/api"; // Fonction API pour récupérer l'état de santé
import type { HealthResponse } from "@/config/api"; // Type de la réponse
import { StatCard } from "@/components/StatCard"; // Composant carte statistique
import { LoadingSpinner } from "@/components/LoadingSpinner"; // Composant spinner de chargement
import { Button } from "@/components/ui/button"; // Composant Button
import { 
  Database, // Icône base de données pour Qdrant
  Cpu, // Icône CPU pour Ollama
  FileText, // Icône fichier pour Embedder
  Clock, // Icône horloge pour Scheduler
  Briefcase, // Icône mallette pour Jobs
  Eye, // Icône œil pour Vision
  Code2, // Icône code pour Code
  Brain, // Icône cerveau pour Mémoire
  RefreshCw, // Icône de rafraîchissement
} from "lucide-react";

// Composant Dashboard
export default function Dashboard() {
  const navigate = useNavigate(); // Hook pour naviguer entre les pages
  const [health, setHealth] = useState<HealthResponse | null>(null); // État pour stocker les données de santé
  const [loading, setLoading] = useState(true); // État de chargement

  // Fonction pour charger l'état de santé du système
  const fetchHealth = async () => {
    setLoading(true); // Active le spinner de chargement
    try {
      const data = await getHealth(); // Appelle l'API /health
      setHealth(data); // Stocke les données reçues
      toast.success("État du système récupéré"); // Notification de succès
    } catch (error) {
      // En cas d'erreur, affiche une notification
      toast.error("Erreur lors de la récupération de l'état du système");
      console.error(error); // Log l'erreur dans la console
    } finally {
      setLoading(false); // Désactive le spinner
    }
  };

  // useEffect pour charger les données au montage du composant
  useEffect(() => {
    fetchHealth(); // Appelle la fonction de chargement
  }, []); // Tableau de dépendances vide = exécution unique au montage

  // Affiche un spinner pendant le chargement
  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-screen">
        <LoadingSpinner size="lg" /> {/* Grand spinner centré */}
      </div>
    );
  }

  // Affiche un message d'erreur si les données ne sont pas disponibles
  if (!health) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen gap-4">
        <p className="text-muted-foreground">Impossible de charger l'état du système</p>
        <Button onClick={fetchHealth}>Réessayer</Button> {/* Bouton pour réessayer */}
      </div>
    );
  }

  // Affiche le contenu principal du dashboard
  return (
    <div className="container mx-auto p-6 space-y-8">
      {/* En-tête avec titre et bouton de rafraîchissement */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Dashboard</h1> {/* Titre principal */}
          <p className="text-muted-foreground mt-1">Vue d'ensemble de l'état du système</p> {/* Sous-titre */}
        </div>
        <Button 
          variant="outline" 
          size="icon" 
          onClick={fetchHealth} // Recharge les données au clic
        >
          <RefreshCw className="h-5 w-5" /> {/* Icône de rafraîchissement */}
        </Button>
      </div>

      {/* Grille de cartes statistiques pour l'état des services */}
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {/* Carte Qdrant (base de données vectorielle) */}
        <StatCard
          title="Qdrant"
          value={health.qdrant ? "En ligne" : "Hors ligne"} // Affiche l'état
          icon={Database} // Icône base de données
          variant={health.qdrant ? "success" : "error"} // Couleur selon l'état
          description="Base de données vectorielle" // Description du service
        />

        {/* Carte Ollama (service LLM) */}
        <StatCard
          title="Ollama"
          value={health.ollama ? "En ligne" : "Hors ligne"}
          icon={Cpu}
          variant={health.ollama ? "success" : "error"}
          description="Service de modèles LLM"
        />

        {/* Carte Embedder (modèle d'embeddings) */}
        <StatCard
          title="Embedder"
          value={health.embedder || "N/A"} // Affiche le nom du modèle
          icon={FileText}
          variant="default"
          description="Modèle d'embeddings actif"
        />

        {/* Carte Scheduler (ordonnanceur de jobs) */}
        <StatCard
          title="Scheduler"
          value={health.scheduler ? "Actif" : "Inactif"}
          icon={Clock}
          variant={health.scheduler ? "success" : "error"}
          description="Ordonnanceur de tâches"
        />

        {/* Carte Jobs (nombre de jobs actifs) */}
        <StatCard
          title="Jobs Actifs"
          value={health.jobs_count} // Affiche le nombre de jobs
          icon={Briefcase}
          variant={health.jobs_count > 0 ? "warning" : "default"} // Orange si jobs actifs
          description={`${health.jobs_count} job(s) en cours`}
        />
      </div>

      {/* Section des raccourcis rapides */}
      <div>
        <h2 className="text-2xl font-semibold mb-4">Raccourcis Rapides</h2>
        
        {/* Grille de boutons pour accéder aux différentes fonctionnalités */}
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {/* Bouton vers la page Vision */}
          <Button
            variant="outline"
            className="h-24 flex flex-col items-center justify-center gap-2"
            onClick={() => navigate("/vision")} // Navigation vers /vision
          >
            <Eye className="h-8 w-8" /> {/* Icône œil */}
            <span className="font-medium">Analyser un Document</span>
          </Button>

          {/* Bouton vers la page Code */}
          <Button
            variant="outline"
            className="h-24 flex flex-col items-center justify-center gap-2"
            onClick={() => navigate("/code")}
          >
            <Code2 className="h-8 w-8" />
            <span className="font-medium">Générer du Code</span>
          </Button>

          {/* Bouton vers la page Mémoire */}
          <Button
            variant="outline"
            className="h-24 flex flex-col items-center justify-center gap-2"
            onClick={() => navigate("/memory")}
          >
            <Brain className="h-8 w-8" />
            <span className="font-medium">Gérer la Mémoire</span>
          </Button>

          {/* Bouton vers la page Jobs */}
          <Button
            variant="outline"
            className="h-24 flex flex-col items-center justify-center gap-2"
            onClick={() => navigate("/jobs")}
          >
            <Clock className="h-8 w-8" />
            <span className="font-medium">Voir les Jobs</span>
          </Button>

          {/* Bouton vers la page Logs */}
          <Button
            variant="outline"
            className="h-24 flex flex-col items-center justify-center gap-2"
            onClick={() => navigate("/logs")}
          >
            <FileText className="h-8 w-8" />
            <span className="font-medium">Consulter les Logs</span>
          </Button>
        </div>
      </div>
    </div>
  );
}
