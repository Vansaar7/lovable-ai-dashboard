// Page Code - Génération de code avec plan, patches et commandes
import { useState } from "react"; // Hook pour gérer l'état local
import { toast } from "sonner"; // Notifications toast
import { generateCode } from "@/lib/api"; // Fonction API pour générer du code
import type { CodeGenerateResponse } from "@/config/api"; // Type de la réponse
import { LoadingSpinner } from "@/components/LoadingSpinner"; // Composant spinner
import { Button } from "@/components/ui/button"; // Composant Button
import { Textarea } from "@/components/ui/textarea"; // Composant Textarea
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"; // Composants Card
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"; // Composants Tabs
import { Label } from "@/components/ui/label"; // Composant Label
import { Copy, CheckCircle2, FileCode, Terminal, ClipboardList } from "lucide-react"; // Icônes
import { cn } from "@/lib/utils"; // Fonction pour combiner les classes CSS

// Composant Code
export default function Code() {
  const [prompt, setPrompt] = useState(""); // État pour le prompt de génération
  const [context, setContext] = useState(""); // État pour le contexte additionnel
  const [loading, setLoading] = useState(false); // État de chargement
  const [result, setResult] = useState<CodeGenerateResponse | null>(null); // État pour le résultat
  const [copiedIndex, setCopiedIndex] = useState<number | null>(null); // État pour l'index de l'élément copié

  // Fonction pour soumettre le formulaire de génération
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault(); // Empêche le rechargement de la page

    // Vérifie qu'un prompt a été saisi
    if (!prompt.trim()) {
      toast.error("Veuillez saisir un prompt"); // Notification d'erreur
      return;
    }

    setLoading(true); // Active le spinner de chargement
    try {
      // Parse le contexte (chaque ligne = un élément du tableau)
      const contextArray = context
        .split("\n") // Sépare les lignes
        .filter((line) => line.trim()) // Supprime les lignes vides
        .map((line) => line.trim()); // Enlève les espaces inutiles

      // Appelle l'API pour générer le code
      const data = await generateCode({
        prompt, // Prompt de génération
        context: contextArray.length > 0 ? contextArray : undefined, // Contexte optionnel
      });

      setResult(data); // Stocke le résultat
      toast.success("Code généré avec succès"); // Notification de succès
    } catch (error) {
      // En cas d'erreur, affiche une notification
      toast.error("Erreur lors de la génération du code");
      console.error(error); // Log l'erreur dans la console
    } finally {
      setLoading(false); // Désactive le spinner
    }
  };

  // Fonction pour copier du texte dans le presse-papiers
  const copyToClipboard = (text: string, index: number) => {
    navigator.clipboard.writeText(text); // Copie le texte
    setCopiedIndex(index); // Marque l'élément comme copié
    toast.success("Copié dans le presse-papiers"); // Notification
    
    // Réinitialise l'indicateur de copie après 2 secondes
    setTimeout(() => setCopiedIndex(null), 2000);
  };

  return (
    <div className="container mx-auto p-6 space-y-8 max-w-6xl">
      {/* En-tête de la page */}
      <div>
        <h1 className="text-3xl font-bold">Code</h1> {/* Titre principal */}
        <p className="text-muted-foreground mt-1">
          Générez du code avec plan d'action, patches et commandes
        </p> {/* Description */}
      </div>

      {/* Formulaire de génération */}
      <Card>
        <CardHeader>
          <CardTitle>Générer du Code</CardTitle>
          <CardDescription>
            Décrivez ce que vous souhaitez créer, et l'IA générera un plan, des patches de code et des commandes
          </CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Champ pour le prompt principal */}
            <div className="space-y-2">
              <Label htmlFor="prompt">Prompt *</Label>
              <Textarea
                id="prompt"
                placeholder="Ex: Créer une API REST avec FastAPI pour gérer des utilisateurs..."
                value={prompt} // Valeur contrôlée par l'état
                onChange={(e) => setPrompt(e.target.value)} // Met à jour l'état
                rows={6} // Hauteur du textarea
                required // Champ obligatoire
              />
            </div>

            {/* Champ pour le contexte additionnel */}
            <div className="space-y-2">
              <Label htmlFor="context">Contexte (optionnel)</Label>
              <Textarea
                id="context"
                placeholder="Ajoutez des informations de contexte (une par ligne)&#10;Ex: Base de données PostgreSQL&#10;Authentification JWT&#10;Python 3.11"
                value={context} // Valeur contrôlée par l'état
                onChange={(e) => setContext(e.target.value)} // Met à jour l'état
                rows={4}
              />
              <p className="text-xs text-muted-foreground">
                Chaque ligne sera considérée comme un élément de contexte séparé
              </p>
            </div>

            {/* Bouton de soumission */}
            <Button 
              type="submit" 
              disabled={loading} // Désactivé pendant le chargement
              className="w-full"
            >
              {loading ? ( // Affiche un spinner pendant le chargement
                <>
                  <LoadingSpinner size="sm" className="mr-2" />
                  Génération en cours...
                </>
              ) : (
                "Générer" // Texte par défaut
              )}
            </Button>
          </form>
        </CardContent>
      </Card>

      {/* Section des résultats avec onglets */}
      {result && (
        <Card>
          <CardHeader>
            <CardTitle>Résultat de la Génération</CardTitle>
            <CardDescription>
              Explorez le plan, les patches et les commandes générés
            </CardDescription>
          </CardHeader>
          <CardContent>
            {/* Système d'onglets pour organiser les résultats */}
            <Tabs defaultValue="plan" className="w-full">
              <TabsList className="grid w-full grid-cols-4">
                {/* Onglet Plan */}
                <TabsTrigger value="plan">
                  <ClipboardList className="h-4 w-4 mr-2" />
                  Plan
                </TabsTrigger>
                {/* Onglet Patches */}
                <TabsTrigger value="patches">
                  <FileCode className="h-4 w-4 mr-2" />
                  Patches ({result.patches.length}) {/* Nombre de patches */}
                </TabsTrigger>
                {/* Onglet Commandes */}
                <TabsTrigger value="commands">
                  <Terminal className="h-4 w-4 mr-2" />
                  Commandes ({result.commands.length}) {/* Nombre de commandes */}
                </TabsTrigger>
                {/* Onglet Markdown brut */}
                <TabsTrigger value="raw">
                  Brut
                </TabsTrigger>
              </TabsList>

              {/* Contenu de l'onglet Plan */}
              <TabsContent value="plan" className="space-y-4">
                {result.plan.length > 0 ? ( // Vérifie s'il y a des éléments dans le plan
                  <div className="space-y-3">
                    {result.plan.map((item, index) => ( // Itère sur chaque élément du plan
                      <div 
                        key={index} 
                        className="flex items-start gap-3 p-4 bg-muted rounded-lg"
                      >
                        <div className="flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-sm font-bold flex-shrink-0">
                          {index + 1} {/* Numéro de l'étape */}
                        </div>
                        <p className="flex-1">{item}</p> {/* Texte de l'étape */}
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-center py-8">Aucun plan généré</p>
                )}
              </TabsContent>

              {/* Contenu de l'onglet Patches */}
              <TabsContent value="patches" className="space-y-4">
                {result.patches.length > 0 ? ( // Vérifie s'il y a des patches
                  result.patches.map((patch, index) => ( // Itère sur chaque patch
                    <div key={index} className="space-y-2">
                      {/* En-tête du patch avec nom de fichier et bouton copier */}
                      <div className="flex items-center justify-between">
                        <h3 className="font-semibold flex items-center gap-2">
                          <FileCode className="h-4 w-4" />
                          {patch.file} {/* Nom du fichier à modifier */}
                        </h3>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => copyToClipboard(patch.content, index)} // Copie le contenu
                        >
                          {copiedIndex === index ? ( // Affiche une icône de validation si copié
                            <CheckCircle2 className="h-4 w-4 text-success" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                      {/* Contenu du patch (code) */}
                      <div className="bg-card border border-border rounded-lg p-4 overflow-x-auto">
                        <pre className="text-sm">
                          <code>{patch.content}</code> {/* Code du patch */}
                        </pre>
                      </div>
                    </div>
                  ))
                ) : (
                  <p className="text-muted-foreground text-center py-8">Aucun patch généré</p>
                )}
              </TabsContent>

              {/* Contenu de l'onglet Commandes */}
              <TabsContent value="commands" className="space-y-4">
                {result.commands.length > 0 ? ( // Vérifie s'il y a des commandes
                  <div className="space-y-3">
                    {result.commands.map((command, index) => ( // Itère sur chaque commande
                      <div 
                        key={index} 
                        className="flex items-center justify-between gap-3 p-4 bg-muted rounded-lg"
                      >
                        <div className="flex items-center gap-3 flex-1">
                          <Terminal className="h-4 w-4 text-muted-foreground flex-shrink-0" />
                          <code className="text-sm font-mono">{command}</code> {/* Commande */}
                        </div>
                        <Button
                          size="sm"
                          variant="ghost"
                          onClick={() => copyToClipboard(command, 1000 + index)} // Copie la commande
                        >
                          {copiedIndex === 1000 + index ? (
                            <CheckCircle2 className="h-4 w-4 text-success" />
                          ) : (
                            <Copy className="h-4 w-4" />
                          )}
                        </Button>
                      </div>
                    ))}
                  </div>
                ) : (
                  <p className="text-muted-foreground text-center py-8">Aucune commande générée</p>
                )}
              </TabsContent>

              {/* Contenu de l'onglet Markdown brut */}
              <TabsContent value="raw" className="space-y-4">
                <div className="relative">
                  {/* Bouton pour copier tout le markdown */}
                  <Button
                    size="sm"
                    variant="ghost"
                    className="absolute top-2 right-2 z-10"
                    onClick={() => copyToClipboard(result.raw, 9999)}
                  >
                    {copiedIndex === 9999 ? (
                      <CheckCircle2 className="h-4 w-4 text-success" />
                    ) : (
                      <Copy className="h-4 w-4" />
                    )}
                  </Button>
                  {/* Affichage du markdown brut */}
                  <div className="bg-card border border-border rounded-lg p-4 overflow-x-auto max-h-96">
                    <pre className="text-sm whitespace-pre-wrap">
                      {result.raw} {/* Markdown brut généré */}
                    </pre>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
