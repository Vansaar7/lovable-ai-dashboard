// Page Jobs - Gestion des tâches et travaux
import { useEffect, useState } from "react"; // Hooks React
import { toast } from "sonner"; // Notifications toast
import { startJob, getAllJobs, getJobStatus } from "@/lib/api"; // Fonctions API
import type { JobStatus } from "@/config/api"; // Type pour les jobs
import { LoadingSpinner } from "@/components/LoadingSpinner"; // Composant spinner
import { StatusBadge } from "@/components/StatusBadge"; // Composant badge de statut
import { Button } from "@/components/ui/button"; // Composant Button
import { Input } from "@/components/ui/input"; // Composant Input
import { Textarea } from "@/components/ui/textarea"; // Composant Textarea
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"; // Composants Card
import { Label } from "@/components/ui/label"; // Composant Label
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog"; // Composants Dialog
import { Plus, RefreshCw, Clock, Calendar, CheckCircle2 } from "lucide-react"; // Icônes

// Composant Jobs
export default function Jobs() {
  // États pour le formulaire de création
  const [taskName, setTaskName] = useState(""); // Nom de la tâche
  const [duration, setDuration] = useState(60); // Durée en minutes
  const [notes, setNotes] = useState(""); // Notes optionnelles
  const [createLoading, setCreateLoading] = useState(false); // Chargement de la création

  // États pour la liste des jobs
  const [jobs, setJobs] = useState<JobStatus[]>([]); // Liste des jobs
  const [listLoading, setListLoading] = useState(true); // Chargement de la liste

  // États pour le dialog de détails
  const [selectedJob, setSelectedJob] = useState<JobStatus | null>(null); // Job sélectionné
  const [dialogOpen, setDialogOpen] = useState(false); // État d'ouverture du dialog
  const [detailsLoading, setDetailsLoading] = useState(false); // Chargement des détails

  // Fonction pour charger la liste des jobs
  const fetchJobs = async () => {
    setListLoading(true); // Active le spinner
    try {
      const data = await getAllJobs(); // Appelle l'API /jobs
      setJobs(data); // Stocke les jobs
    } catch (error) {
      // En cas d'erreur
      toast.error("Erreur lors du chargement des jobs");
      console.error(error); // Log l'erreur
    } finally {
      setListLoading(false); // Désactive le spinner
    }
  };

  // useEffect pour charger les jobs au montage et toutes les 10 secondes
  useEffect(() => {
    fetchJobs(); // Premier chargement
    const interval = setInterval(fetchJobs, 10000); // Rafraîchit toutes les 10s
    return () => clearInterval(interval); // Nettoie l'intervalle au démontage
  }, []);

  // Fonction pour créer un nouveau job
  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault(); // Empêche le rechargement de la page

    // Vérifie que le nom de la tâche est saisi
    if (!taskName.trim()) {
      toast.error("Veuillez saisir un nom de tâche");
      return;
    }

    setCreateLoading(true); // Active le spinner
    try {
      // Appelle l'API pour créer le job
      await startJob({
        task_name: taskName,
        duration_minutes: duration,
        notes: notes || undefined,
      });

      toast.success("Job créé avec succès"); // Notification de succès
      // Réinitialise le formulaire
      setTaskName("");
      setDuration(60);
      setNotes("");
      // Recharge la liste des jobs
      fetchJobs();
    } catch (error) {
      // En cas d'erreur
      toast.error("Erreur lors de la création du job");
      console.error(error);
    } finally {
      setCreateLoading(false); // Désactive le spinner
    }
  };

  // Fonction pour afficher les détails d'un job
  const handleViewDetails = async (jobId: string) => {
    setDetailsLoading(true); // Active le spinner
    setDialogOpen(true); // Ouvre le dialog

    try {
      // Appelle l'API pour récupérer le statut détaillé
      const data = await getJobStatus(jobId);
      setSelectedJob(data); // Stocke le job sélectionné
    } catch (error) {
      // En cas d'erreur
      toast.error("Erreur lors du chargement des détails");
      console.error(error);
      setDialogOpen(false); // Ferme le dialog
    } finally {
      setDetailsLoading(false); // Désactive le spinner
    }
  };

  // Fonction pour formater le temps restant en mm:ss
  const formatTimeLeft = (seconds: number): string => {
    if (seconds <= 0) return "00:00"; // Si temps écoulé
    const mins = Math.floor(seconds / 60); // Minutes
    const secs = seconds % 60; // Secondes restantes
    return `${mins.toString().padStart(2, "0")}:${secs.toString().padStart(2, "0")}`; // Format mm:ss
  };

  return (
    <div className="container mx-auto p-6 space-y-8 max-w-6xl">
      {/* En-tête de la page avec bouton de rafraîchissement */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold">Jobs</h1> {/* Titre principal */}
          <p className="text-muted-foreground mt-1">
            Gérez vos tâches et travaux en cours
          </p> {/* Description */}
        </div>
        <Button 
          variant="outline" 
          size="icon" 
          onClick={fetchJobs} // Recharge les jobs au clic
        >
          <RefreshCw className="h-5 w-5" /> {/* Icône de rafraîchissement */}
        </Button>
      </div>

      {/* Grille avec formulaire de création et liste des jobs */}
      <div className="grid gap-6 lg:grid-cols-3">
        {/* Colonne de gauche : Formulaire de création */}
        <div className="lg:col-span-1">
          <Card>
            <CardHeader>
              <CardTitle>Créer un Job</CardTitle>
              <CardDescription>
                Lancez une nouvelle tâche planifiée
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleCreate} className="space-y-4">
                {/* Champ nom de la tâche */}
                <div className="space-y-2">
                  <Label htmlFor="taskName">Nom de la tâche *</Label>
                  <Input
                    id="taskName"
                    placeholder="Ex: Analyse de données"
                    value={taskName} // Valeur contrôlée
                    onChange={(e) => setTaskName(e.target.value)} // Met à jour l'état
                    required // Champ obligatoire
                  />
                </div>

                {/* Champ durée */}
                <div className="space-y-2">
                  <Label htmlFor="duration">Durée (minutes) *</Label>
                  <Input
                    id="duration"
                    type="number"
                    min={1}
                    value={duration} // Valeur contrôlée
                    onChange={(e) => setDuration(parseInt(e.target.value))} // Met à jour l'état
                    required // Champ obligatoire
                  />
                </div>

                {/* Champ notes */}
                <div className="space-y-2">
                  <Label htmlFor="notes">Notes (optionnel)</Label>
                  <Textarea
                    id="notes"
                    placeholder="Informations additionnelles..."
                    value={notes} // Valeur contrôlée
                    onChange={(e) => setNotes(e.target.value)} // Met à jour l'état
                    rows={3}
                  />
                </div>

                {/* Bouton de soumission */}
                <Button 
                  type="submit" 
                  disabled={createLoading} // Désactivé pendant le chargement
                  className="w-full"
                >
                  {createLoading ? ( // Affiche un spinner pendant le chargement
                    <>
                      <LoadingSpinner size="sm" className="mr-2" />
                      Création...
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4 mr-2" />
                      Créer
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </div>

        {/* Colonne de droite : Liste des jobs */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Jobs Actifs</CardTitle>
              <CardDescription>
                Liste de tous les jobs en cours et terminés
              </CardDescription>
            </CardHeader>
            <CardContent>
              {listLoading ? ( // Affiche un spinner pendant le chargement
                <div className="flex items-center justify-center py-12">
                  <LoadingSpinner size="lg" />
                </div>
              ) : jobs.length === 0 ? ( // Si aucun job
                <p className="text-center text-muted-foreground py-12">
                  Aucun job actif
                </p>
              ) : (
                // Liste des jobs
                <div className="space-y-4">
                  {jobs.map((job) => ( // Itère sur chaque job
                    <div 
                      key={job.job_id} 
                      className="p-4 bg-muted rounded-lg space-y-3"
                    >
                      {/* En-tête du job avec nom et statut */}
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold">{job.task_name}</h3> {/* Nom de la tâche */}
                        <StatusBadge status={job.status}> {/* Badge de statut */}
                          {job.status === "active" && "Actif"}
                          {job.status === "completed" && "Terminé"}
                          {job.status === "failed" && "Échoué"}
                        </StatusBadge>
                      </div>

                      {/* Informations du job */}
                      <div className="grid grid-cols-2 gap-3 text-sm">
                        {/* Temps restant */}
                        <div className="flex items-center gap-2">
                          <Clock className="h-4 w-4 text-muted-foreground" />
                          <span>Temps restant: {formatTimeLeft(job.time_left_seconds)}</span>
                        </div>
                        {/* Checkpoints */}
                        <div className="flex items-center gap-2">
                          <CheckCircle2 className="h-4 w-4 text-muted-foreground" />
                          <span>Checkpoints: {job.checkpoints_count}</span>
                        </div>
                        {/* Date de démarrage */}
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span className="text-xs">
                            Démarré: {new Date(job.started_at).toLocaleString("fr-FR")}
                          </span>
                        </div>
                        {/* Date de fin prévue */}
                        <div className="flex items-center gap-2">
                          <Calendar className="h-4 w-4 text-muted-foreground" />
                          <span className="text-xs">
                            Fin prévue: {new Date(job.will_end_at).toLocaleString("fr-FR")}
                          </span>
                        </div>
                      </div>

                      {/* Bouton pour voir les détails */}
                      <Button
                        size="sm"
                        variant="outline"
                        onClick={() => handleViewDetails(job.job_id)} // Ouvre le dialog
                        className="w-full"
                      >
                        Voir les détails
                      </Button>
                    </div>
                  ))}
                </div>
              )}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* Dialog pour les détails d'un job */}
      <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
        <DialogContent className="max-w-2xl">
          <DialogHeader>
            <DialogTitle>Détails du Job</DialogTitle>
            <DialogDescription>
              Informations complètes sur le job sélectionné
            </DialogDescription>
          </DialogHeader>

          {detailsLoading ? ( // Affiche un spinner pendant le chargement
            <div className="flex items-center justify-center py-12">
              <LoadingSpinner size="lg" />
            </div>
          ) : selectedJob ? ( // Affiche les détails si disponibles
            <div className="space-y-6">
              {/* Nom de la tâche */}
              <div>
                <h3 className="text-lg font-semibold mb-2">{selectedJob.task_name}</h3>
                <StatusBadge status={selectedJob.status}>
                  {selectedJob.status === "active" && "Actif"}
                  {selectedJob.status === "completed" && "Terminé"}
                  {selectedJob.status === "failed" && "Échoué"}
                </StatusBadge>
              </div>

              {/* Grille d'informations */}
              <div className="grid grid-cols-2 gap-4">
                {/* ID du job */}
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">Job ID</p>
                  <p className="text-sm font-mono">{selectedJob.job_id}</p>
                </div>
                {/* Temps restant */}
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">Temps restant</p>
                  <p className="text-sm">{formatTimeLeft(selectedJob.time_left_seconds)}</p>
                </div>
                {/* Checkpoints */}
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">Checkpoints</p>
                  <p className="text-sm">{selectedJob.checkpoints_count}</p>
                </div>
                {/* Date de démarrage */}
                <div className="space-y-1">
                  <p className="text-sm font-medium text-muted-foreground">Démarré</p>
                  <p className="text-sm">{new Date(selectedJob.started_at).toLocaleString("fr-FR")}</p>
                </div>
                {/* Date de fin prévue */}
                <div className="space-y-1 col-span-2">
                  <p className="text-sm font-medium text-muted-foreground">Fin prévue</p>
                  <p className="text-sm">{new Date(selectedJob.will_end_at).toLocaleString("fr-FR")}</p>
                </div>
              </div>

              {/* Notes si disponibles */}
              {selectedJob.notes && (
                <div className="space-y-2">
                  <p className="text-sm font-medium text-muted-foreground">Notes</p>
                  <div className="bg-muted p-4 rounded-lg">
                    <p className="text-sm whitespace-pre-wrap">{selectedJob.notes}</p>
                  </div>
                </div>
              )}
            </div>
          ) : null}
        </DialogContent>
      </Dialog>
    </div>
  );
}
