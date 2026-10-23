(function(){
"use strict";
document.documentElement.lang="en-GB";
/* inside a claude.ai artifact the frame cannot print, so Print buttons hide there; on the school site they show */
try{if(window.self!==window.top)document.documentElement.setAttribute("data-framed","")}catch(e){document.documentElement.setAttribute("data-framed","")}
/* Commonplace: one IIFE split into pieces (src/manifest.txt). Content files push into these arrays; no import/export. */
/* storage helpers: every write goes through lsSet, so a failed write is counted (swFail, savedwork-version.js) */
function lsGet(k){try{return localStorage.getItem(k)}catch(e){return null}}
function lsSet(k,v){try{localStorage.setItem(k,v);return true}catch(e){if(typeof swFail==="function")swFail(e);return false}}
const POEMS=[],UNSEEN=[],UNSEEN_SETS=[];
/* the five heads, as a commonplace book was indexed */
const HEADS = [
  {k:"I", name:"Intimacy", sub:"and desire", latin:"Amor"},
  {k:"D", name:"Distance", sub:"and loss", latin:"Absentia"},
  {k:"P", name:"Power", sub:"and autonomy", latin:"Potestas"},
  {k:"F", name:"Family", sub:"and identity", latin:"Familia"},
  {k:"M", name:"Memory", sub:"and change", latin:"Memoria"}
];
