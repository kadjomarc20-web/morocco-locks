// Petit script lancé AVANT l'affichage (dans <head>, autorisé par le nonce de la CSP).
// 1. « js » : le hero passe en mode scroll story sans clignoter.
// 2. Thème : choix mémorisé, sinon réglage du téléphone → data-theme="light|dark" (pas de flash blanc).
// 3. Intro : déjà vue pendant cette visite, ou animations réduites → data-intro="vue" (jamais affichée).

export const CLE_THEME = "ml-theme";
export const CLE_INTRO = "ml-intro-vue";

export const scriptTete = `(function(){var d=document.documentElement;d.classList.add("js");try{var t=localStorage.getItem("${CLE_THEME}");d.dataset.theme=t==="dark"||t==="light"?t:matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";if(sessionStorage.getItem("${CLE_INTRO}")||matchMedia("(prefers-reduced-motion: reduce)").matches)d.dataset.intro="vue"}catch(e){}})()`;
