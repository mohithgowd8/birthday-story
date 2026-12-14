/**
 * passwordGate.js
 * Isolated client-side password verification and in-memory session access state
 * for the birthday surprise entry gate.
 *
 * Note: Client-side gating is intended purely for this personal birthday surprise
 * presentation and is not a cryptographic security boundary.
 */

const GIFT_PASSCODE = '1088';

let unlockedInActiveSession = false;

/**
 * Verifies the entered password using an exact, case-sensitive match.
 * @param {string} input
 * @returns {boolean}
 */
export function verifyGiftPassword(input) {
  return typeof input === 'string' && input === GIFT_PASSCODE;
}

/**
 * Returns whether the gift has already been unlocked during this active page session.
 * Resets automatically on page refresh.
 * @returns {boolean}
 */
export function isSessionUnlocked() {
  return unlockedInActiveSession;
}

/**
 * Marks the current active page session as unlocked.
 */
export function markSessionUnlocked() {
  unlockedInActiveSession = true;
}
