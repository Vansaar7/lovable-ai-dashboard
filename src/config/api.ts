// URL de base de l'API FastAPI backend
// Cette constante est utilisée dans tous les appels API
export const API_BASE_URL = "http://localhost:8000";

// Types TypeScript pour les réponses de l'API

// Type pour la réponse de l'endpoint /health
export interface HealthResponse {
  qdrant: boolean; // État du service Qdrant (base vectorielle)
  ollama: boolean; // État du service Ollama (modèles LLM)
  embedder: string; // Nom du modèle d'embeddings utilisé
  scheduler: boolean; // État du scheduler de jobs
  jobs_count: number; // Nombre de jobs actifs
}

// Type pour la réponse de l'endpoint /vision/analyze
export interface VisionAnalysisResponse {
  ok: boolean; // Indique si l'analyse s'est bien passée
  type: "image" | "pdf"; // Type de document analysé
  summary?: string; // Résumé textuel du document
  extracted_text?: string; // Texte extrait (pour les PDFs)
  analysis?: any; // Analyse détaillée (structure variable)
  timestamp: string; // Date et heure de l'analyse
}

// Type pour la requête de génération de code
export interface CodeGenerateRequest {
  prompt: string; // Description de ce qu'on veut générer
  context?: string[]; // Contexte additionnel (fichiers, infos)
  max_tokens?: number; // Limite de tokens pour la génération
}

// Type pour la réponse de l'endpoint /code/generate
export interface CodeGenerateResponse {
  ok: boolean; // Indique si la génération a réussi
  raw: string; // Markdown brut généré par le modèle
  plan: string[]; // Liste des étapes du plan d'action
  patches: CodePatch[]; // Liste des modifications de code proposées
  commands: string[]; // Liste des commandes à exécuter
}

// Type pour un patch de code individuel
export interface CodePatch {
  file: string; // Chemin du fichier à modifier
  content: string; // Contenu de la modification (diff ou code complet)
}

// Type pour la requête d'ajout en mémoire
export interface MemoryUpsertRequest {
  texts: string[]; // Liste de textes à ajouter en mémoire
  metadata?: Record<string, any>[]; // Métadonnées associées (optionnel)
}

// Type pour la requête de recherche en mémoire
export interface MemorySearchRequest {
  query: string; // Texte de la requête de recherche
  top_k?: number; // Nombre de résultats à retourner (défaut: 5)
}

// Type pour un résultat de recherche en mémoire
export interface MemorySearchResult {
  text: string; // Texte trouvé
  score: number; // Score de similarité (0 à 1)
  metadata?: Record<string, any>; // Métadonnées associées
}

// Type pour la réponse de recherche en mémoire
export interface MemorySearchResponse {
  results: MemorySearchResult[]; // Liste des résultats
}

// Type pour la requête de création d'un job
export interface JobStartRequest {
  task_name: string; // Nom de la tâche
  duration_minutes: number; // Durée prévue en minutes
  notes?: string; // Notes optionnelles sur le job
}

// Type pour le statut d'un job
export interface JobStatus {
  job_id: string; // Identifiant unique du job
  task_name: string; // Nom de la tâche
  status: "active" | "completed" | "failed"; // État actuel du job
  started_at: string; // Date/heure de démarrage (ISO)
  will_end_at: string; // Date/heure de fin prévue (ISO)
  time_left_seconds: number; // Temps restant en secondes
  checkpoints_count: number; // Nombre de checkpoints enregistrés
  notes?: string; // Notes sur le job
}

// Type pour un log individuel
export interface LogEntry {
  timestamp: string; // Date/heure du log (ISO)
  type: string; // Type de log (vision, code, memory, job, etc.)
  details: Record<string, any>; // Détails du log (structure variable)
}

// Type pour la réponse de l'endpoint /logs
export interface LogsResponse {
  total: number; // Nombre total de logs
  logs: LogEntry[]; // Liste des logs
}
