/** Shared constants for runtime messaging and defaults. */
export const MESSAGE_TYPES = {
  GROUP_TABS: 'GROUP_TABS',
  SAVE_SESSION: 'SAVE_SESSION',
  RESTORE_SESSION: 'RESTORE_SESSION',
  GET_HISTORY_PATTERNS: 'GET_HISTORY_PATTERNS',
  OPEN_COMMAND_PALETTE: 'OMNI_OPEN_PALETTE',
  TRACKER_SCAN: 'OMNI_TRACKER_SCAN',
  TOGGLE_DARK_MODE: 'OMNI_TOGGLE_DARK_MODE',
  OPTIMIZE_PRINT: 'OMNI_OPTIMIZE_PRINT'
};

export const DEFAULT_SETTINGS = {
  darkMode: false,
  autoCloseMinutes: 240,
  textExpanders: {
    '/sig': 'Best regards,\nOmniSuite Pro User',
    '/ty': 'Thank you for your time.'
  }
};
