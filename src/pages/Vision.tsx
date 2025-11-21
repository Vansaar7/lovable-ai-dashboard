// Page Vision - Analyse de documents (images et PDFs)
import { useState } from "react"; // Hook pour gérer l'état local
import { toast } from "sonner"; // Notifications toast
import { analyzeVision } from "@/lib/api"; // Fonction API pour analyser un document
import type { VisionAnalysisResponse } from "@/config/api"; // Type de la réponse
import { LoadingSpinner } from "@/components/LoadingSpinner"; // Composant spinner
import { StatusBadge } from "@/components/StatusBadge"; // Composant badge de statut
import { Button } from "@/components/ui/button"; // Composant Button
import { Textarea } from "@/components/ui/textarea"; // Composant Textarea
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"; // Composants Card
import { Upload, FileImage, FileText, Calendar } from "lucide-react"; // Icônes
import { Label } from "@/components/ui/label"; // Composant Label

// Composant Vision
export default function Vision() {
  const [file, setFile] = useState<File | null>(null); // État pour le fichier sélectionné
  const [instruction, setInstruction] = useState(""); // État pour l'instruction optionnelle
  const [loading, setLoading] = useState(false); // État de chargement
  const [result, setResult] = useState<VisionAnalysisResponse | null>(null); // État pour le résultat de l'analyse

  // Fonction appelée lors de la sélection d'un fichier
  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFile = e.target.files?.[0]; // Récupère le premier fichier sélectionné
    if (selectedFile) {
      setFile(selectedFile); // Stocke le fichier dans l'état
      setResult(null); // Réinitialise le résultat précédent
    }
  };

  // Fonction pour soumettre le formulaire d'analyse
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Empêche le rechargement de la page

    // Vérifie qu'un fichier a été sélectionné
    if (!file) {
      toast.error("Veuillez sélectionner un fichier"); // Notification d'erreur
      return;
    }

    setLoading(true); // Active le spinner de chargement
    try {
      // Appelle l'API pour analyser le document
      const data = await analyzeVision(file, instruction || undefined);
      setResult(data); // Stocke le résultat
      toast.success("Document analysé avec succès"); // Notification de succès
    } catch (error) {
      // En cas d'erreur, affiche une notification
      toast.error("Erreur lors de l'analyse du document");
      console.error(error); // Log l'erreur dans la console
    } finally {
      setLoading(false); // Désactive le spinner
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-8 max-w-4xl">
      {/* En-tête de la page */}
      <div>
        <h1 className="text-3xl font-bold">Vision</h1> {/* Titre principal */}
        <p className="text-muted-foreground mt-1">
          Analysez des images ou des documents PDF avec l'IA
        </p> {/* Description */}
      </div>

      {/* Formulaire d'upload et d'analyse */}
      <Card>
        <CardHeader>
          <CardTitle>Analyser un Document</CardTitle> {/* Titre de la carte */}
          <CardDescription>
            Uploadez une image (JPG, PNG) ou un PDF et ajoutez optionnellement une instruction
          </CardDescription> {/* Description */}
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Section d'upload de fichier */}
            <div className="space-y-2">
              <Label htmlFor="file">Fichier</Label> {/* Label du champ */}
              <div className="flex items-center gap-4">
                {/* Input de type file caché, déclenché par le bouton */}
                <input
                  id="file"
                  type="file"
                  accept="image/*,.pdf" // Accepte images et PDFs
                  onChange={handleFileChange} // Appelle la fonction au changement
                  className="hidden" // Caché visuellement
                />
                <Button
                  type="button"
                  variant="outline"
                  onClick={() => document.getElementById("file")?.click()} // Déclenche le clic sur l'input
                >
                  <Upload className="h-4 w-4 mr-2" /> {/* Icône d'upload */}
                  Choisir un fichier
                </Button>
                {/* Affiche le nom du fichier si sélectionné */}
                {file && (
                  <span className="text-sm text-muted-foreground truncate">
                    {file.name} {/* Nom du fichier */}
                  </span>
                )}
              </div>
            </div>

            {/* Champ pour l'instruction optionnelle */}
            <div className="space-y-2">
              <Label htmlFor="instruction">Instruction (optionnel)</Label>
              <Textarea
                id="instruction"
                placeholder="Ex: Extraire le texte principal, identifier les éléments clés..."
                value={instruction} // Valeur contrôlée par l'état
                onChange={(e) => setInstruction(e.target.value)} // Met à jour l'état
                rows={4} // Hauteur du textarea
              />
            </div>

            {/* Bouton de soumission */}
            <Button 
              type="submit" 
              disabled={loading || !file} // Désactivé pendant le chargement ou si pas de fichier
              className="w-full"
            >
              {loading ? ( // Affiche un spinner pendant le chargement
                <>
                  <LoadingSpinner size="sm" className="mr-2" />
                  Analyse en cours...
                </>
              ) : (
                "Analyser" // Texte par défaut
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Section des résultats (affichée uniquement si un résultat existe) */}
      {result && (
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle>Résultat de l'Analyse</CardTitle>
              {/* Badge indiquant le type de document */}
              <StatusBadge status="info">
                {result.type === "image" ? (
                  <>
                    <FileImage className="h-3 w-3 mr-1 inline" />
                    Image
                  </>
                ) : (
                  <>
                    <FileText className="h-3 w-3 mr-1 inline" />
                    PDF
                  </>
                )}
              </StatusBadge>
            </div>
            {/* Date et heure de l'analyse */}
            <CardDescription className="flex items-center gap-1 mt-2">
              <Calendar className="h-3 w-3" />
              {new Date(result.timestamp).toLocaleString("fr-FR")} {/* Format français */}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {/* Affiche le résumé si disponible */}
            {result.summary && (
              <div className="space-y-2">
                <h3 className="font-semibold">Résumé</h3>
                <div className="bg-muted p-4 rounded-lg">
                  <p className="whitespace-pre-wrap">{result.summary}</p> {/* Préserve les sauts de ligne */}
                </div>
              </div>
            )}

            {/* Affiche le texte extrait si disponible (PDFs) */}
            {result.extracted_text && (
              <div className="space-y-2">
                <h3 className="font-semibold">Texte Extrait</h3>
                <div className="bg-muted p-4 rounded-lg max-h-64 overflow-y-auto">
                  <p className="whitespace-pre-wrap text-sm">{result.extracted_text}</p>
                </div>
              </div>
            )}

            {/* Affiche l'analyse détaillée si disponible */}
            {result.analysis && (
              <div className="space-y-2">
                <h3 className="font-semibold">Analyse Détaillée</h3>
                <div className="bg-muted p-4 rounded-lg">
                  <pre className="text-sm overflow-x-auto">
                    {JSON.stringify(result.analysis, null, 2)} {/* Affiche le JSON formaté */}
                  </pre>
                </div>
              </div>
            )}

            {/* Notification que le résultat a été enregistré en mémoire */}
            <div className="bg-success/10 border border-success/50 p-4 rounded-lg">
              <p className="text-sm text-success-foreground">
                ✓ Ce résultat a été enregistré dans la mémoire vectorielle
              </p>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
