/** True when the page was opened with ?debug=hustle. */
export function isDebugMode(): boolean {
  return new URLSearchParams(window.location.search).get('debug') === 'hustle'
}
