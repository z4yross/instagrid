import { Media } from '@capacitor-community/media'

/** Album the exported posts land in, so they are easy to find when posting. */
const ALBUM = 'InstaGrid'

async function albumId(): Promise<string> {
  const find = async () =>
    (await Media.getAlbums()).albums.find((album) => album.name === ALBUM)?.identifier
  const existing = await find()
  if (existing) return existing
  await Media.createAlbum({ name: ALBUM })
  const created = await find()
  if (!created) throw new Error(`The ${ALBUM} album could not be created`)
  return created
}

function toDataUrl(blob: Blob): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => resolve(reader.result as string)
    reader.onerror = () => reject(reader.error ?? new Error('Reading the image failed'))
    reader.readAsDataURL(blob)
  })
}

/**
 * Save rendered posts to the phone's gallery (SPEC V57). Names keep their
 * number prefix so the album sorts in upload order.
 */
export async function saveToGallery(files: readonly { fileName: string; blob: Blob }[]) {
  const albumIdentifier = await albumId()
  for (const file of files) {
    await Media.savePhoto({
      path: await toDataUrl(file.blob),
      albumIdentifier,
      fileName: file.fileName.replace(/\.[^.]+$/, ''),
    })
  }
}
