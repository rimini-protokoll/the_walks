import AsyncStorage from '@react-native-async-storage/async-storage'

const PHOTO_CHECKPOINT_KEY = '@thewalks/photo_checkpoint'
const CHECKPOINT_MAX_AGE_MS = 30 * 60 * 1000

export const createTrack = (item, id) => ({
  id: id || item.id,
  url: item.srcUri,
  title: item.title,
  artist: 'The Walks',
  artwork: item.iconUri,
})

/**
 * Splits a walk's prompt list into prologue setup prompts and mid-walk triggers,
 * and constructs the interleaved TrackPlayer queue [seg0, prompt0, seg1, ...].
 */
export function buildWalkQueueData(_walk, parentId, activeWalkId) {
  const rawPrompts = _walk.userPrompt || []
  // Prologue setup prompts appear at the start of the walk (e.g. Park, Supermarkt, Spielplatz).
  // They have triggerTime 0 (with a known typo of 9 for Supermarkt B prompt 2 in de.md).
  // Mid-walk prompts all have triggerTime >= 60.
  const firstMidWalkIdx = rawPrompts.findIndex(
    p => typeof p.triggerTime === 'number' && p.triggerTime >= 60,
  )
  const prologueCutoff =
    firstMidWalkIdx === -1
      ? rawPrompts[0]?.triggerTime === 0
        ? rawPrompts.length
        : 0
      : rawPrompts[0]?.triggerTime === 0
      ? firstMidWalkIdx
      : 0

  const rawPrologues = rawPrompts.slice(0, prologueCutoff)
  const rawMidWalk = rawPrompts.slice(prologueCutoff)

  const prologues = rawPrologues.map((prompt, i) => ({
    ...prompt,
    triggerTime: 0,
    index: i,
    prologueIndex: i,
    prologueTotal: rawPrologues.length,
    isPrologue: true,
    isLastPrologue: i === rawPrologues.length - 1,
    isLast: rawMidWalk.length === 0 && i === rawPrologues.length - 1,
    parentId,
    activeWalk: activeWalkId,
  }))

  const midWalkPrompts = rawMidWalk.map((prompt, k) => ({
    ...prompt,
    index: prologueCutoff + k,
    midWalkIndex: k,
    isPrologue: false,
    isLastPrologue: false,
    isLast: k === rawMidWalk.length - 1,
    parentId,
    activeWalk: activeWalkId,
  }))

  const allPrompts = [...prologues, ...midWalkPrompts]

  const tracks = [createTrack(_walk, `${_walk.id}#seg0`)]
  midWalkPrompts.forEach((prompt, k) => {
    const isLast = k === midWalkPrompts.length - 1
    tracks.push(
      createTrack(
        {
          srcUri: prompt.srcUri,
          title: prompt.title,
          iconUri: _walk.iconUri,
        },
        `${_walk.id}#p${prompt.index}`,
      ),
    )
    if (!isLast) {
      tracks.push(createTrack(_walk, `${_walk.id}#seg${k + 1}`))
    }
  })

  return { prologues, midWalkPrompts, allPrompts, tracks }
}

/**
 * Saves an active photo-prompt checkpoint before handing off to the external camera
 * so an OS memory kill or Activity recreation can restore the exact walk prompt.
 */
export async function savePhotoCheckpoint(checkpoint) {
  try {
    await AsyncStorage.setItem(
      PHOTO_CHECKPOINT_KEY,
      JSON.stringify({ ...checkpoint, timestamp: Date.now() }),
    )
  } catch (e) {
    console.warn('Failed to save photo checkpoint:', e)
  }
}

export async function clearPhotoCheckpoint() {
  try {
    await AsyncStorage.removeItem(PHOTO_CHECKPOINT_KEY)
  } catch (_) {}
}

/**
 * Reads and immediately clears any recent (<30 min) photo checkpoint on startup.
 */
export async function consumePhotoCheckpoint() {
  try {
    const raw = await AsyncStorage.getItem(PHOTO_CHECKPOINT_KEY)
    if (!raw) {
      return null
    }
    await AsyncStorage.removeItem(PHOTO_CHECKPOINT_KEY)
    const parsed = JSON.parse(raw)
    if (
      !parsed ||
      !parsed.walkId ||
      typeof parsed.timestamp !== 'number' ||
      Date.now() - parsed.timestamp > CHECKPOINT_MAX_AGE_MS
    ) {
      return null
    }
    return parsed
  } catch (_) {
    return null
  }
}
