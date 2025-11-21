// Fonctions utilitaires pour les appels API
import { API_BASE_URL } from "@/config/api";
import type {
  HealthResponse,
  VisionAnalysisResponse,
  CodeGenerateRequest,
  CodeGenerateResponse,
  MemoryUpsertRequest,
  MemorySearchRequest,
  MemorySearchResponse,
  JobStartRequest,
  JobStatus,
  LogsResponse,
} from "@/config/api";

// Fonction helper pour gérer les erreurs HTTP
async function handleResponse<T>(response: Response): Promise<T> {
  // Vérifie si la réponse HTTP est OK (200-299)
  if (!response.ok) {
    // Récupère le message d'erreur du backend si disponible
    const errorData = await response.json().catch(() => ({}));
    // Lance une exception avec le message d'erreur
    throw new Error(errorData.message || `Erreur HTTP ${response.status}`);
  }
  // Parse et retourne le JSON de la réponse
  return response.json();
}

// API: Récupère l'état de santé du système
export async function getHealth(): Promise<HealthResponse> {
  // Appelle l'endpoint /health
  const response = await fetch(`${API_BASE_URL}/health`);
  // Retourne les données parsées
  return handleResponse<HealthResponse>(response);
}

// API: Analyse un document (image ou PDF)
export async function analyzeVision(
  file: File, // Fichier à analyser
  instruction?: string // Instruction optionnelle pour l'analyse
): Promise<VisionAnalysisResponse> {
  // Crée un objet FormData pour l'upload multipart
  const formData = new FormData();
  // Ajoute le fichier au FormData
  formData.append("file", file);
  // Ajoute l'instruction si fournie
  if (instruction) {
    formData.append("instruction", instruction);
  }

  // Envoie la requête POST avec le FormData
  const response = await fetch(`${API_BASE_URL}/vision/analyze`, {
    method: "POST",
    body: formData, // Pas de Content-Type, le navigateur le définit automatiquement pour FormData
  });

  // Retourne les données parsées
  return handleResponse<VisionAnalysisResponse>(response);
}

// API: Génère du code à partir d'un prompt
export async function generateCode(
  request: CodeGenerateRequest // Objet contenant prompt, context, max_tokens
): Promise<CodeGenerateResponse> {
  // Envoie la requête POST avec le JSON du prompt
  const response = await fetch(`${API_BASE_URL}/code/generate`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json", // Indique qu'on envoie du JSON
    },
    body: JSON.stringify(request), // Convertit l'objet en JSON
  });

  // Retourne les données parsées
  return handleResponse<CodeGenerateResponse>(response);
}

// API: Ajoute des textes en mémoire (Qdrant)
export async function upsertMemory(
  request: MemoryUpsertRequest // Objet contenant texts et metadata
): Promise<{ ok: boolean; count: number }> {
  // Envoie la requête POST avec les textes à ajouter
  const response = await fetch(`${API_BASE_URL}/memory/upsert`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  // Retourne la confirmation d'ajout
  return handleResponse<{ ok: boolean; count: number }>(response);
}

// API: Recherche dans la mémoire (RAG)
export async function searchMemory(
  request: MemorySearchRequest // Objet contenant query et top_k
): Promise<MemorySearchResponse> {
  // Envoie la requête POST avec la query de recherche
  const response = await fetch(`${API_BASE_URL}/memory/search`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  // Retourne les résultats de recherche
  return handleResponse<MemorySearchResponse>(response);
}

// API: Démarre un nouveau job
export async function startJob(
  request: JobStartRequest // Objet contenant task_name, duration_minutes, notes
): Promise<JobStatus> {
  // Envoie la requête POST pour créer le job
  const response = await fetch(`${API_BASE_URL}/jobs/start`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(request),
  });

  // Retourne le statut initial du job
  return handleResponse<JobStatus>(response);
}

// API: Récupère le statut d'un job spécifique
export async function getJobStatus(jobId: string): Promise<JobStatus> {
  // Appelle l'endpoint /jobs/{job_id}
  const response = await fetch(`${API_BASE_URL}/jobs/${jobId}`);
  // Retourne le statut du job
  return handleResponse<JobStatus>(response);
}

// API: Récupère la liste de tous les jobs actifs
export async function getAllJobs(): Promise<JobStatus[]> {
  // Appelle l'endpoint /jobs
  const response = await fetch(`${API_BASE_URL}/jobs`);
  // Retourne la liste des jobs
  return handleResponse<JobStatus[]>(response);
}

// API: Récupère les logs du système
export async function getLogs(limit: number = 200): Promise<LogsResponse> {
  // Appelle l'endpoint /logs avec le paramètre limit
  const response = await fetch(`${API_BASE_URL}/logs?limit=${limit}`);
  // Retourne les logs parsés
  return handleResponse<LogsResponse>(response);
}
