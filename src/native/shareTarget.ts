import { Capacitor } from '@capacitor/core'
import { Filesystem } from '@capacitor/filesystem'
import { CapacitorShareTarget } from '@capgo/capacitor-share-target'
import type { SharedFile } from '@capgo/capacitor-share-target'

async function toFile(shared: SharedFile): Promise<File> {
  const response = await fetch(Capacitor.convertFileSrc(shared.uri))
  if (!response.ok) throw new Error(`Reading ${shared.name} failed (${response.status})`)
  const blob = await response.blob()
  return new File([blob], shared.name, { type: shared.mimeType || blob.type })
}

/** The plugin hands over copies in the app cache; drop each once it is imported. */
async function discard(shared: SharedFile) {
  if (!shared.uri.startsWith('file:') && !shared.uri.startsWith('/')) return
  try {
    await Filesystem.deleteFile({ path: shared.uri })
  } catch {
    // Already gone, or Android cleared the cache: nothing to do.
  }
}

/**
 * Photos shared to InstaGrid from the gallery or another app (SPEC V58).
 * `onFiles` receives the ones that could be read; `onUnreadable` the names of the rest.
 */
export function listenForSharedPhotos(
  onFiles: (files: File[]) => void,
  onUnreadable: (names: string[]) => void
) {
  const handle = CapacitorShareTarget.addListener('shareReceived', async (event) => {
    const files: File[] = []
    const unreadable: string[] = []
    for (const shared of event.files ?? []) {
      try {
        files.push(await toFile(shared))
      } catch (error) {
        console.error(`Shared file ${shared.name} could not be read`, error)
        unreadable.push(shared.name)
      } finally {
        await discard(shared)
      }
    }
    if (files.length) onFiles(files)
    if (unreadable.length) onUnreadable(unreadable)
  })
  return () => void handle.then((h) => h.remove())
}
