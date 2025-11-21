// Page Logs - Visualisation des journaux système
import { useEffect, useState } from "react"; // Hooks React
import { toast } from "sonner"; // Notifications toast
import { getLogs } from "@/lib/api"; // Fonction API pour récupérer les logs
import type { LogEntry } from "@/config/api"; // Type pour les entrées de log
import { LoadingSpinner } from "@/components/LoadingSpinner"; // Composant spinner
import { StatusBadge } from "@/components/StatusBadge"; // Composant badge de statut
import { Button } from "@/components/ui/button"; // Composant Button
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"; // Composants Card
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"; // Composants Select
import { RefreshCw, Calendar, Filter } from "lucide-react"; // Icônes
import { Label } from "@/components/ui/label"; // Composant Label

// Composant Logs
export default function Logs() {
  const [logs, setLogs] = useState<LogEntry[]>([]); // État pour stocker les logs
  const [filteredLogs, setFilteredLogs] = useState<LogEntry[]>([]); // État pour les logs filtrés
  const [loading, setLoading] = useState(true); // État de chargement
  const [typeFilter, setTypeFilter] = useState<string>("all"); // État du filtre de type

  // Fonction pour charger les logs
  const fetchLogs = async () => {
    setLoading(true); // Active le spinner
    try {
      const data = await getLogs(200); // Appelle l'API /logs avec limite de 200
      setLogs(data.logs); // Stocke les logs
      setFilteredLogs(data.logs); // Initialise les logs filtrés
      toast.success(`${data.total} log(s) chargé(s)`); // Notification de succès
    } catch (error) {
      // En cas d'erreur
      toast.error("Erreur lors du chargement des logs");
      console.error(error); // Log l'erreur dans la console
    } finally {
      setLoading(false); // Désactive le spinner
    }
  };

  // useEffect pour charger les logs au montage
  useEffect(() => {
    fetchLogs(); // Premier chargement
  }, []); // Tableau de dépendances vide = exécution unique

  // useEffect pour filtrer les logs quand le filtre change
  useEffect(() => {
    if (typeFilter === "all") {
      // Si "Tous", affiche tous les logs
      setFilteredLogs(logs);
    } else {
      // Sinon, filtre par type
      setFilteredLogs(logs.filter((log) => log.type === typeFilter));
    }
  }, [typeFilter, logs]); // Se déclenche quand typeFilter ou logs change

  // Extrait les types uniques de logs pour le filtre
  const uniqueTypes = Array.from(new Set(logs.map((log) => log.type))); // Set pour éviter les doublons

  // Fonction pour déterminer le statut du badge selon le type de log
  const getLogStatusVariant = (type: string): "success" | "error" | "warning" | "info" => {
    // Mapping simple des types vers des variantes
    if (type.includes("error") || type.includes("failed")) return "error"; // Rouge pour erreurs
    if (type.includes("success") || type.includes("completed")) return "success"; // Vert pour succès
    if (type.includes("warning") || type.includes("warn")) return "warning"; // Orange pour avertissements
    return "info"; // Bleu par défaut
  };

  return (
    <div className="container mx-auto p-6 space-y-8 max-w-6xl">
      {/* En-tête de la page avec bouton de rafraîchissement */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Logs</h1> {/* Titre principal */}
          <p className="text-muted-foreground mt-1">
            Consultez l'historique des événements système
          </p> {/* Description */}
        </div>
        <Button 
          variant="outline" 
          size="icon" 
          onClick={fetchLogs} // Recharge les logs au clic
        >
          <RefreshCw className="h-5 w-5" /> {/* Icône de rafraîchissement */}
        </Button>
      </div>

      {/* Carte principale avec filtre et liste des logs */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <div>
              <CardTitle>Journal des Événements</CardTitle>
              <CardDescription>
                {filteredLogs.length} log(s) affichés sur {logs.length} total {/* Compteurs */}
              </CardDescription>
            </div>

            {/* Filtre par type de log */}
            <div className="flex items-center gap-2">
              <Filter className="h-4 w-4 text-muted-foreground" /> {/* Icône filtre */}
              <Select value={typeFilter} onValueChange={setTypeFilter}>
                <SelectTrigger className="w-[180px]">
                  <SelectValue placeholder="Filtrer par type" /> {/* Placeholder */}
                </SelectTrigger>
                <SelectContent>
                  {/* Option "Tous" */}
                  <SelectItem value="all">Tous les types</SelectItem>
                  {/* Options dynamiques selon les types trouvés */}
                  {uniqueTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type} {/* Nom du type */}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
        </CardHeader>

        <CardContent>
          {loading ? ( // Affiche un spinner pendant le chargement
            <div className="flex items-center justify-center py-12">
              <LoadingSpinner size="lg" />
            </div>
          ) : filteredLogs.length === 0 ? ( // Si aucun log après filtrage
            <p className="text-center text-muted-foreground py-12">
              Aucun log trouvé
            </p>
          ) : (
            // Liste des logs dans un conteneur scrollable
            <div className="space-y-3 max-h-[600px] overflow-y-auto">
              {filteredLogs.map((log, index) => ( // Itère sur chaque log
                <div 
                  key={index} 
                  className="p-4 bg-muted rounded-lg space-y-2 hover:bg-muted/80 transition-colors"
                >
                  {/* En-tête du log avec type et date */}
                  <div className="flex items-center justify-between">
                    <StatusBadge status={getLogStatusVariant(log.type)}>
                      {log.type} {/* Type de log */}
                    </StatusBadge>
                    <div className="flex items-center gap-1 text-xs text-muted-foreground">
                      <Calendar className="h-3 w-3" /> {/* Icône calendrier */}
                      {new Date(log.timestamp).toLocaleString("fr-FR")} {/* Date formatée */}
                    </div>
                  </div>

                  {/* Détails du log (si disponibles) */}
                  {log.details && Object.keys(log.details).length > 0 && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-2 pt-2 border-t border-border">
                      {Object.entries(log.details).map(([key, value]) => ( // Itère sur chaque détail
                        <div key={key} className="text-sm">
                          <span className="font-medium text-muted-foreground">{key}:</span> {/* Clé */}
                          <span className="ml-1">
                            {typeof value === "object" // Si valeur complexe
                              ? JSON.stringify(value) // Convertit en JSON
                              : String(value) // Sinon convertit en string
                            }
                          </span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
