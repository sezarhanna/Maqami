// Every call to the backend goes through this file, so the API contract lives
// in one place. Later this is generated from the OpenAPI spec.

export type Health = {
  status: string
  version: string
  environment: string
}

export async function getHealth(signal?: AbortSignal): Promise<Health> {
  const response = await fetch('/api/health', { signal })
  if (!response.ok) {
    throw new Error(`API answered ${response.status}`)
  }
  return (await response.json()) as Health
}
