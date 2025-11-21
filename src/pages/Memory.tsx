// Page Mémoire - Gestion de la base de connaissances vectorielle
import { useState } from "react"; // Hook pour gérer l'état local
import { toast } from "sonner"; // Notifications toast
import { upsertMemory, searchMemory } from "@/lib/api"; // Fonctions API
import type { MemorySearchResult } from "@/config/api"; // Type pour les résultats
import { LoadingSpinner } from "@/components/LoadingSpinner"; // Composant spinner
import { Button } from "@/components/ui/button"; // Composant Button
import { Textarea } from "@/components/ui/textarea"; // Composant Textarea
import { Input } from "@/components/ui/input"; // Composant Input
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"; // Composants Card
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"; // Composants Tabs
import { Label } from "@/components/ui/label"; // Composant Label
import { Badge } from "@/components/ui/badge"; // Composant Badge
import { Plus, Search, Database } from "lucide-react"; // Icônes

// Composant Memory
export default function Memory() {
  // États pour l'ajout en mémoire
  const [text, setText] = useState(""); // Texte à ajouter
  const [metadata, setMetadata] = useState(""); // Métadonnées (JSON ou clé:valeur)
  const [upsertLoading, setUpsertLoading] = useState(false); // Chargement de l'ajout

  // États pour la recherche
  const [query, setQuery] = useState(""); // Requête de recherche
  const [topK, setTopK] = useState(5); // Nombre de résultats
  const [searchLoading, setSearchLoading] = useState(false); // Chargement de la recherche
  const [searchResults, setSearchResults] = useState<MemorySearchResult[]>([]); // Résultats

  // Fonction pour ajouter du texte en mémoire
  const handleUpsert = async (e: React.FormEvent) => {
    e.preventDefault(); // Empêche le rechargement de la page

    // Vérifie qu'un texte a été saisi
    if (!text.trim()) {
      toast.error("Veuillez saisir un texte"); // Notification d'erreur
      return;
    }

    setUpsertLoading(true); // Active le spinner
    try {
      // Parse les métadonnées si fournies
      let parsedMetadata: Record<string, any> | undefined;
      if (metadata.trim()) {
        try {
          // Tente de parser comme JSON
          parsedMetadata = JSON.parse(metadata);
        } catch {
          // Si ce n'est pas du JSON, crée un objet avec une clé "notes"
          parsedMetadata = { notes: metadata };
        }
      }

      // Appelle l'API pour ajouter en mémoire
      await upsertMemory({
        texts: [text], // Un seul texte dans ce cas
        metadata: parsedMetadata ? [parsedMetadata] : undefined, // Métadonnées optionnelles
      });

      toast.success("Texte ajouté à la mémoire"); // Notification de succès
      setText(""); // Réinitialise le champ texte
      setMetadata(""); // Réinitialise les métadonnées
    } catch (error) {
      // En cas d'erreur
      toast.error("Erreur lors de l'ajout en mémoire");
      console.error(error); // Log l'erreur
    } finally {
      setUpsertLoading(false); // Désactive le spinner
    }
  };

  // Fonction pour rechercher dans la mémoire
  const handleSearch = async (e: React.FormEvent) => {
    e.preventDefault(); // Empêche le rechargement de la page

    // Vérifie qu'une requête a été saisie
    if (!query.trim()) {
      toast.error("Veuillez saisir une requête"); // Notification d'erreur
      return;
    }

    setSearchLoading(true); // Active le spinner
    try {
      // Appelle l'API pour rechercher
      const data = await searchMemory({
        query, // Requête de recherche
        top_k: topK, // Nombre de résultats souhaités
      });

      setSearchResults(data.results); // Stocke les résultats
      toast.success(`${data.results.length} résultat(s) trouvé(s)`); // Notification
    } catch (error) {
      // En cas d'erreur
      toast.error("Erreur lors de la recherche");
      console.error(error); // Log l'erreur
    } finally {
      setSearchLoading(false); // Désactive le spinner
    }
  };

  return (
    <div className="container mx-auto p-6 space-y-8 max-w-4xl">
      {/* En-tête de la page */}
      <div>
        <h1 className="text-3xl font-bold">Mémoire</h1> {/* Titre principal */}
        <p className="text-muted-foreground mt-1">
          Gérez la base de connaissances vectorielle (RAG)
        </p> {/* Description */}
      </div>

      {/* Système d'onglets pour Ajouter / Rechercher */}
      <Tabs defaultValue="add" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          {/* Onglet Ajouter */}
          <TabsTrigger value="add">
            <Plus className="h-4 w-4 mr-2" />
            Ajouter
          </TabsTrigger>
          {/* Onglet Rechercher */}
          <TabsTrigger value="search">
            <Search className="h-4 w-4 mr-2" />
            Rechercher
          </TabsTrigger>
        </TabsList>

        {/* Contenu de l'onglet Ajouter */}
        <TabsContent value="add">
          <Card>
            <CardHeader>
              <CardTitle>Ajouter en Mémoire</CardTitle>
              <CardDescription>
                Ajoutez du texte avec des métadonnées optionnelles
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleUpsert} className="space-y-6">
                {/* Champ texte à ajouter */}
                <div className="space-y-2">
                  <Label htmlFor="text">Texte *</Label>
                  <Textarea
                    id="text"
                    placeholder="Entrez le texte à ajouter en mémoire..."
                    value={text} // Valeur contrôlée
                    onChange={(e) => setText(e.target.value)} // Met à jour l'état
                    rows={8}
                    required // Champ obligatoire
                  />
                </div>

                {/* Champ métadonnées */}
                <div className="space-y-2">
                  <Label htmlFor="metadata">Métadonnées (optionnel)</Label>
                  <Textarea
                    id="metadata"
                    placeholder='JSON: {"source": "doc.pdf", "page": 1}&#10;ou texte libre'
                    value={metadata} // Valeur contrôlée
                    onChange={(e) => setMetadata(e.target.value)} // Met à jour l'état
                    rows={3}
                  />
                  <p className="text-xs text-muted-foreground">
                    Accepte du JSON valide ou du texte libre
                  </p>
                </div>

                {/* Bouton de soumission */}
                <Button 
                  type="submit" 
                  disabled={upsertLoading} // Désactivé pendant le chargement
                  className="w-full"
                >
                  {upsertLoading ? ( // Affiche un spinner pendant le chargement
                    <>
                      <LoadingSpinner size="sm" className="mr-2" />
                      Ajout en cours...
                    </>
                  ) : (
                    <>
                      <Database className="h-4 w-4 mr-2" />
                      Ajouter
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Contenu de l'onglet Rechercher */}
        <TabsContent value="search" className="space-y-6">
          {/* Formulaire de recherche */}
          <Card>
            <CardHeader>
              <CardTitle>Rechercher dans la Mémoire</CardTitle>
              <CardDescription>
                Recherchez des documents similaires avec la recherche vectorielle
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSearch} className="space-y-6">
                {/* Champ requête de recherche */}
                <div className="space-y-2">
                  <Label htmlFor="query">Requête *</Label>
                  <Textarea
                    id="query"
                    placeholder="Entrez votre requête de recherche..."
                    value={query} // Valeur contrôlée
                    onChange={(e) => setQuery(e.target.value)} // Met à jour l'état
                    rows={4}
                    required // Champ obligatoire
                  />
                </div>

                {/* Champ nombre de résultats */}
                <div className="space-y-2">
                  <Label htmlFor="topk">Nombre de résultats</Label>
                  <Input
                    id="topk"
                    type="number"
                    min={1}
                    max={50}
                    value={topK} // Valeur contrôlée
                    onChange={(e) => setTopK(parseInt(e.target.value))} // Met à jour l'état
                  />
                  <p className="text-xs text-muted-foreground">
                    Entre 1 et 50 résultats
                  </p>
                </div>

                {/* Bouton de soumission */}
                <Button 
                  type="submit" 
                  disabled={searchLoading} // Désactivé pendant le chargement
                  className="w-full"
                >
                  {searchLoading ? ( // Affiche un spinner pendant le chargement
                    <>
                      <LoadingSpinner size="sm" className="mr-2" />
                      Recherche en cours...
                    </>
                  ) : (
                    <>
                      <Search className="h-4 w-4 mr-2" />
                      Rechercher
                    </>
                  )}
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Affichage des résultats de recherche */}
          {searchResults.length > 0 && (
            <Card>
              <CardHeader>
                <CardTitle>Résultats ({searchResults.length})</CardTitle>
                <CardDescription>
                  Documents trouvés par ordre de similarité
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                {searchResults.map((result, index) => ( // Itère sur chaque résultat
                  <div 
                    key={index}
                    className="p-4 bg-muted rounded-lg space-y-3"
                  >
                    {/* En-tête du résultat avec score de similarité */}
                    <div className="flex items-center justify-between">
                      <Badge variant="outline">
                        Similarité: {(result.score * 100).toFixed(1)}% {/* Score en pourcentage */}
                      </Badge>
                      <span className="text-sm text-muted-foreground">
                        Résultat #{index + 1}
                      </span>
                    </div>

                    {/* Texte du résultat */}
                    <p className="whitespace-pre-wrap text-sm">
                      {result.text}
                    </p>

                    {/* Métadonnées si disponibles */}
                    {result.metadata && Object.keys(result.metadata).length > 0 && (
                      <div className="flex flex-wrap gap-2 pt-2 border-t border-border">
                        {Object.entries(result.metadata).map(([key, value]) => ( // Itère sur chaque métadonnée
                          <Badge key={key} variant="secondary" className="text-xs">
                            {key}: {String(value)} {/* Affiche clé: valeur */}
                          </Badge>
                        ))}
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>
          )}
        </TabsContent>
      </Tabs>
    </div>
  );
}
