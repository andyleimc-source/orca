declare const ORCA_OWN_BUILD: boolean | undefined

/**
 * Set at build time for a locally repackaged build. The official feed would offer
 * a build signed by another team over it, so such a build never checks.
 */
export function isOwnBuild(): boolean {
  // oxlint-disable-next-line unicorn/no-typeof-undefined -- undeclared wherever vite did not build this file
  return typeof ORCA_OWN_BUILD !== 'undefined' && ORCA_OWN_BUILD === true
}
