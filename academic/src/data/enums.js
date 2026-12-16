// Closed sets of options used across content and components.

export const LINK_TYPE = Object.freeze({
  CODE: "code",
  LIVE: "live",
  VIDEO: "video",
  PAPER: "paper",
  CERTIFICATE: "certificate",
});

export const LINK_LABEL = Object.freeze({
  [LINK_TYPE.CODE]: "Code",
  [LINK_TYPE.LIVE]: "Live demo",
  [LINK_TYPE.VIDEO]: "Demo video",
  [LINK_TYPE.PAPER]: "Paper",
  [LINK_TYPE.CERTIFICATE]: "Certificate",
});

export const PUBLICATION_STATUS = Object.freeze({
  PRESENTED: "Presented",
  SUBMITTED: "Submitted",
  IN_PREPARATION: "In preparation",
});

/** How a featured project is visualised on the homepage. */
export const SHOWCASE = Object.freeze({
  SCREENSHOT: "screenshot",
  CITATIONS: "citations",
  RESULTS: "results",
  BEFORE_AFTER: "before-after",
  PROTOCOLS: "protocols",
});

export const BUTTON_VARIANT = Object.freeze({
  PRIMARY: "primary",
  SECONDARY: "secondary",
  GHOST: "ghost",
});

export const THEME = Object.freeze({
  LIGHT: "light",
  DARK: "dark",
});

export const FORM_STATUS = Object.freeze({
  IDLE: "idle",
  SUBMITTING: "submitting",
  SUCCESS: "success",
  ERROR: "error",
});
