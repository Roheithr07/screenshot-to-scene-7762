export function shouldPlayIntro(alreadyPlayedThisSession: boolean, prefersReducedMotion: boolean) {
  return !alreadyPlayedThisSession && !prefersReducedMotion;
}