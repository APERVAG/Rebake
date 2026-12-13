
const RAYONS = {"legumes":"Fruits & légumes","viande":"Viande, poisson & œufs","cremerie":"Crèmerie & fromage","epicerie":"Épicerie","surgeles":"Surgelés","boulangerie":"Boulangerie","patisserie":"Pâtisserie"};
const CATALOG = {"poulet-blanc":["blancs de poulet","viande","4","poulet"],"poulet-cuisse":["cuisses de poulet","viande","4","poulet"],"poulet-emince":["poulet émincé","viande","500 g","poulet"],"dinde":["escalopes de dinde","viande","4","dinde"],"boeuf-emince":["bœuf émincé","viande","400 g","bœuf"],"boeuf-hache":["bœuf haché","viande","400 g","bœuf haché"],"porc-cotes":["côtes de porc","viande","4","porc"],"porc-emince":["échine de porc émincée","viande","500 g","porc"],"saucisses":["saucisses de volaille","viande","4","saucisses"],"merguez":["merguez","viande","4","merguez"],"veau":["escalopes de veau","viande","4","veau"],"agneau":["côtelettes d'agneau","viande","8","agneau"],"magret":["magret de canard","viande","2","magret de canard"],"lardons":["lardons","viande","150 g","lardons"],"jambon":["tranches de jambon blanc","viande","4","jambon"],"saumon":["pavés de saumon","viande","4","saumon"],"saumon-fume":["saumon fumé","viande","4 tranches","saumon fumé"],"cabillaud":["filets de cabillaud","viande","4","cabillaud"],"lieu":["filets de lieu noir","viande","4","lieu noir"],"thon":["steaks de thon frais","viande","4","thon"],"crevettes":["crevettes décortiquées","viande","400 g","crevettes"],"moules":["moules","viande","1 kg","moules"],"saint-jacques":["noix de Saint-Jacques","viande","400 g","Saint-Jacques"],"oeufs":["œufs","viande","6","œufs"],"tofu":["tofu ferme","cremerie","400 g","tofu"],"riz":["riz basmati","epicerie","250 g","riz"],"riz-risotto":["riz à risotto","epicerie","300 g","riz à risotto"],"pates":["pâtes (penne ou fusilli)","epicerie","400 g","pâtes"],"pates-completes":["pâtes complètes","epicerie","400 g","pâtes complètes"],"spaghetti":["spaghetti","epicerie","400 g","spaghetti"],"nouilles":["nouilles chinoises","epicerie","250 g","nouilles"],"nouilles-riz":["nouilles de riz","epicerie","250 g","nouilles de riz"],"gnocchi":["gnocchi frais","epicerie","500 g","gnocchi"],"semoule":["semoule","epicerie","300 g","semoule"],"quinoa":["quinoa","epicerie","250 g","quinoa"],"boulgour":["boulgour","epicerie","250 g","boulgour"],"polenta":["polenta","epicerie","250 g","polenta"],"pommes-terre":["pommes de terre","legumes","1 kg","pommes de terre"],"patate-douce":["patates douces","legumes","800 g","patates douces"],"pain":["pain","boulangerie","1 baguette","pain"],"courgette":["courgettes","legumes","3","courgettes"],"aubergine":["aubergines","legumes","2","aubergines"],"poivron":["poivrons","legumes","2","poivrons"],"tomate":["tomates","legumes","4","tomates"],"tomate-cerise":["tomates cerises","legumes","500 g","tomates cerises"],"carotte":["carottes","legumes","3","carottes"],"brocoli":["brocoli","legumes","1","brocoli"],"chou-fleur":["chou-fleur","legumes","1","chou-fleur"],"epinard":["épinards frais","legumes","300 g","épinards"],"haricot-vert":["haricots verts","legumes","400 g","haricots verts"],"champignon":["champignons de Paris","legumes","300 g","champignons"],"oignon":["oignons","legumes","2","oignons"],"ail":["gousses d'ail","legumes","3","ail"],"echalote":["échalotes","legumes","2","échalotes"],"salade":["salade verte","legumes","1","salade"],"concombre":["concombre","legumes","1","concombre"],"fenouil":["fenouil","legumes","2","fenouil"],"asperge":["asperges vertes","legumes","1 botte","asperges"],"petits-pois":["petits pois surgelés","surgeles","300 g","petits pois"],"mais":["maïs en boîte","epicerie","1 boîte","maïs"],"celeri":["branches de céleri","legumes","2","céleri"],"potimarron":["potimarron","legumes","1/2","potimarron"],"poireau":["poireaux","legumes","2","poireaux"],"betterave":["betteraves cuites","epicerie","1 paquet","betteraves"],"avocat":["avocats","legumes","2","avocat"],"germes-soja":["germes de soja","legumes","150 g","germes de soja"],"aneth":["aneth frais","legumes","1 petite botte","aneth"],"persil":["persil plat","legumes","1 petite botte","persil"],"basilic":["basilic frais","legumes","1 petite botte","basilic"],"coriandre":["coriandre fraîche","legumes","1 petite botte","coriandre"],"ciboulette":["ciboulette","legumes","1 botte","ciboulette"],"gingembre":["gingembre frais","legumes","1 morceau","gingembre"],"thym":["thym frais","legumes","1 branche","thym"],"beurre":["beurre","cremerie","30 g","beurre"],"creme":["crème liquide","cremerie","20 cl","crème"],"lait":["lait","cremerie","25 cl","lait"],"mozzarella":["mozzarella","cremerie","2 boules","mozzarella"],"parmesan":["parmesan râpé","cremerie","50 g","parmesan"],"chevre":["fromage de chèvre frais","cremerie","1 bûche","chèvre"],"comte":["comté râpé","cremerie","100 g","comté"],"yaourt":["yaourt nature","cremerie","2","yaourt"],"huile":["huile d'olive","epicerie","",null,true],"sel":["sel","epicerie","",null,true],"poivre":["poivre","epicerie","",null,true],"eau":["eau","epicerie","",null,true],"soja":["sauce soja","epicerie","3 c. à soupe","sauce soja"],"sesame":["huile de sésame","epicerie","1 c. à café","huile de sésame"],"lait-coco":["lait de coco","epicerie","40 cl","lait de coco"],"tomate-concentree":["tomate concentrée","epicerie","1 c. à soupe","tomate concentrée"],"tomates-pellees":["tomates pelées en boîte","epicerie","1 boîte","tomates pelées"],"tomates-concassees":["tomates concassées en boîte","epicerie","1 boîte","tomates concassées"],"curry":["curry en poudre","epicerie","2 c. à soupe","curry"],"curcuma":["curcuma","epicerie","1 c. à café","curcuma"],"cumin":["cumin","epicerie","1 c. à café","cumin"],"paprika":["paprika fumé","epicerie","1 c. à café","paprika"],"piment":["piment doux","epicerie","1 c. à café","piment"],"herbes":["herbes de Provence","epicerie","2 c. à café","herbes de Provence"],"olives":["olives dénoyautées","epicerie","100 g","olives"],"capres":["câpres","epicerie","1 c. à soupe","câpres"],"moutarde":["moutarde","epicerie","2 c. à soupe","moutarde"],"vinaigre":["vinaigre","epicerie","1 c. à soupe","vinaigre"],"miel":["miel","epicerie","1 c. à soupe","miel"],"bouillon":["bouillon de légumes en cube","epicerie","1 cube","bouillon"],"chapelure":["chapelure","epicerie","4 c. à soupe","chapelure"],"cacahuetes":["cacahuètes non salées","epicerie","50 g","cacahuètes"],"sucre":["sucre roux","epicerie","1 c. à soupe","sucre roux"],"gingembre-poudre":["gingembre en poudre","epicerie","1 c. à café","gingembre en poudre"],"muscade":["muscade râpée","epicerie","1 pincée","muscade"],"origan":["origan séché","epicerie","1 c. à café","origan"],"lentilles":["lentilles corail","epicerie","300 g","lentilles corail"],"pois-chiches":["pois chiches en boîte","epicerie","2 boîtes","pois chiches"],"haricots-rouges":["haricots rouges en boîte","epicerie","2 boîtes","haricots rouges"],"thon-boite":["thon en boîte","epicerie","2 boîtes","thon"],"pate-feuilletee":["pâte feuilletée","surgeles","1 rouleau","pâte feuilletée"],"pate-brisee":["pâte brisée","surgeles","1 rouleau","pâte brisée"],"citron":["citron","legumes","2","citron"],"citron-vert":["citrons verts","legumes","2","citrons verts"],"chou":["chou vert","legumes","1/2","chou"],"colombo":["épice colombo","epicerie","2 c. à soupe","colombo"],"farine":["farine","epicerie","4 c. à soupe","farine"],"choucroute":["choucroute","epicerie","500 g","choucroute"],"sarrasin":["sarrasin (kasza)","epicerie","300 g","sarrasin"],"fromage-frire":["fromage à frire (type hermelín)","cremerie","4","fromage à frire"],"mayonnaise":["mayonnaise","epicerie","3 c. à soupe","mayonnaise"],"fromage-blanc":["fromage blanc (tvorog)","cremerie","400 g","fromage blanc"],"noix":["cerneaux de noix","epicerie","80 g","noix"],"cornichons":["cornichons","epicerie","6","cornichons"]};

;


"use strict";
/* Données fournies par le script précédent : CATALOG, RAYONS, RECETTES (chaque recette a un rid) */

const UN_JOUR = 86400000;
const RAYON_ORDRE = ["legumes", "viande", "cremerie", "epicerie", "surgeles", "boulangerie", "patisserie"];

let feteSelection = null; /* fête du défi sélectionnée : { cle, nom, date, pats } */
let patPid = null;       /* pâtisserie du défi sélectionnée (pid) */
let vue = "jour";
let filtreDispo = "";
let filtreDispoP = "";
let selFav = new Set();
let dispo = lireDispo();
let pers = parseInt(localStorage.getItem("pers-v1"), 10) || 4;
let lastApercu = null;

/* ---------- recettes personnelles (ajoutées par l'utilisateur) ---------- */
function lirePerso(){ try { return JSON.parse(localStorage.getItem("perso-v1") || "[]"); } catch(e){ return []; } }
function sauverPerso(l){ localStorage.setItem("perso-v1", JSON.stringify(l)); }
function slug(s){
  return String(s).toLowerCase().replace(/œ/g, "oe").replace(/æ/g, "ae").normalize("NFD").replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "") || "ingredient";
}
/* fusionne les recettes personnelles dans le livre au démarrage */
(function(){
  lirePerso().forEach(p => { if (!PATISSERIES.some(x => x.pid === p.pid)) PATISSERIES.push(p); });
})();

/* ---------- recettes supprimées par l'utilisateur (restaurables) ---------- */
function lireSupprimees(){ try { return JSON.parse(localStorage.getItem("supprimees-v1") || "[]"); } catch(e){ return []; } }
function sauverSupprimees(l){ localStorage.setItem("supprimees-v1", JSON.stringify(l)); }
(function(){
  lireSupprimees().forEach(r => { const i = PATISSERIES.findIndex(p => p.pid === r.pid); if (i >= 0) PATISSERIES.splice(i, 1); });
})();

/* ---------- quantités selon le nombre de personnes ---------- */
function qteScalee(qte, base){
  if (!qte) return "";
  const ratio = pers / (base || 4);
  if (ratio === 1) return qte;
  const s = String(qte);
  const range = s.match(/^(\d+(?:[.,]\d+)?)\s*(?:à|–|-)\s*(\d+(?:[.,]\d+)?)\s*(.*)$/);
  if (range){
    const f = n => { const r = Math.round(parseFloat(n.replace(",", ".")) * ratio); return r < 1 ? 1 : r; };
    return f(range[1]) + " à " + f(range[2]) + (range[3] ? " " + range[3] : "");
  }
  const m = s.match(/^(\d+(?:\s*\/\s*\d+)?(?:[.,]\d+)?)\s*(.*)$/);
  if (!m) return qte;
  let v;
  if (m[1].indexOf("/") >= 0){ const p = m[1].split("/").map(Number); v = p[1] ? p[0] / p[1] : p[0]; }
  else v = parseFloat(m[1].replace(",", "."));
  if (isNaN(v)) return qte;
  const unit = (m[2] || "").trim();
  const nv = v * ratio;
  const fmt = x => String(Math.round(x * 100) / 100).replace(".", ",");
  if (/^kg/i.test(unit)) return fmt(nv) + " kg";
  if (/^g\b/i.test(unit)){
    if (nv >= 1000) return fmt(nv / 1000) + " kg";
    return Math.round(nv) + " g";
  }
  if (/^cl/i.test(unit)){
    if (nv >= 100) return fmt(nv / 100) + " L";
    return Math.round(nv) + " cl";
  }
  if (/^ml/i.test(unit)){
    if (nv >= 1000) return fmt(nv / 1000) + " L";
    return Math.round(nv) + " ml";
  }
  const r = Math.round(nv);
  return (r < 1 ? 1 : r) + (unit ? " " + unit : "");
}
function qteHtml(i, r){ return i.qte ? "<b>" + esc(qteScalee(i.qte, r.pers)) + "</b> " : ""; }
function htmlTags(r){
  return '<div class="badges">' +
    (r.origine ? '<span class="badge">' + esc(r.origine) + "</span>" : "") +
    (r.tags || []).map(t => '<span class="badge tag">' + esc(t) + "</span>").join("") +
  "</div>";
}
function htmlSelectPers(){
  const opts = [2, 3, 4, 5, 6, 8].map(n => '<option value="' + n + '"' + (n === pers ? " selected" : "") + ">" + n + "</option>").join("");
  return '<label class="lbl-pers">Personnes&nbsp;: <select class="selPers">' + opts + "</select></label>";
}

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s == null ? "" : s)
  .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

/* ---------- dates ---------- */
function formatDate(d){ return d.toLocaleDateString("fr-FR", {weekday:"long", day:"numeric", month:"long", year:"numeric"}); }

/* ---------- anciennes éditions (conservées pour l'export/import) ---------- */
function lireEdits(){ try { return JSON.parse(localStorage.getItem("edit-v1") || "{}"); } catch(e){ return {}; } }

/* ---------- favoris ---------- */
function cleFav(r){ return "r" + (r.rid != null ? r.rid : "x" + (r.nom || "")); }
function lireFavoris(){ try { return JSON.parse(localStorage.getItem("favoris-v1") || "[]"); } catch(e){ return []; } }
function sauverFavoris(f){ localStorage.setItem("favoris-v1", JSON.stringify(f)); }
function estFavori(r){ const k = cleFav(r); return lireFavoris().some(f => f.cle === k); }
function toggleFavori(r){
  const f = lireFavoris(); const k = cleFav(r); const i = f.findIndex(x => x.cle === k);
  if (i >= 0) f.splice(i, 1);
  else f.push({ cle: k, nom: r.nom, ajouteLe: Date.now(), recette: JSON.parse(JSON.stringify(r)) });
  sauverFavoris(f); majCompteur();
}
function majCompteur(){ const n = lireFavoris().length; $("nbFav").textContent = n ? "(" + n + ")" : ""; }

/* ---------- utilitaires édition ---------- */
function devinerRayon(nom){
  const n = String(nom).toLowerCase();
  if (/poulet|dinde|bœuf|boeuf|porc|veau|agneau|canard|magret|saumon|cabillaud|lieu|thon|crevette|moules|saint-jacques|jambon|lardon|œuf|oeuf|saucisse|merguez|tofu/.test(n)) return "viande";
  if (/lait|crème|creme|beurre|fromage|chèvre|chevre|mozzarella|parmesan|comté|yaourt/.test(n)) return "cremerie";
  if (/pain|baguette/.test(n)) return "boulangerie";
  if (/surgel/.test(n)) return "surgeles";
  if (/courgette|aubergine|poivron|tomate|carotte|brocoli|chou|épinard|epinard|haricot|champignon|oignon|ail|échalote|echalote|salade|concombre|fenouil|asperge|céleri|celeri|potimarron|poireau|avocat|citron|persil|basilic|aneth|coriandre|ciboulette|gingembre|petits pois|germes|patate|betterave/.test(n)) return "legumes";
  return "epicerie";
}
/* ---------- rendu d'une carte recette ---------- */
function htmlBadges(r){
  const pat = r.type === "patisserie";
  return '<div class="badges">' +
    '<span class="badge">Préparation : ' + r.prep + ' min</span>' +
    '<span class="badge cuisson">Cuisson : ' + r.cuisson + ' min' + (pat ? "" : " (≤ 30 min)") + '</span>' +
    (pat ? '<span class="badge">Pâtisserie</span>' : '<span class="badge">Équilibré</span>') +
    '<span class="badge">' + (r.pers || 4) + ' pers.</span></div>';
}

function htmlRecette(r, opts){
  opts = opts || {};
  const fav = estFavori(r);
  const cle = cleFav(r);
  const photo = lirePhoto(cle);
  return (opts.modale ? '<button class="fermer" data-fermer title="Fermer">✕</button>' : "") +
    "<h2>" + esc(r.nom) + "</h2>" +
    '<div class="sous-titre">' +
      [opts.jour ? formatDate(opts.jour) : "", opts.source ? esc(opts.source) : ""].filter(Boolean).join(" — ") +
    "</div>" +
    htmlBadges(r) +
    htmlTags(r) +
    '<div class="actions">' +
      htmlSelectPers() +
      '<button class="bouton etoile' + (fav ? " actif" : "") + '" data-fav="' + esc(cle) + '">' +
        (fav ? "★ Retirer des favoris" : "☆ Ajouter aux favoris") + "</button>" +
      '<a class="bouton" target="_blank" rel="noopener noreferrer" href="https://www.marmiton.org/recettes/recherche.aspx?aqt=' + encodeURIComponent(r.nom.split(",")[0].trim()) + '">🔎 Voir sur Marmiton</a>' +
      (opts.modale ? '<button class="bouton danger" data-suppr-recette="' + esc(r.pid) + '" title="Supprimer de mon livre">🗑 Supprimer</button>' : "") +
      (opts.modale ? '<button class="bouton" data-fermer>Fermer</button>' : "") +
    "</div>" +
    "<h3>Ingrédients</h3><ul class='ingredients'>" +
      r.ingredients.map(i => "<li>" + qteHtml(i, r) + esc(i.nom) + "</li>").join("") +
    "</ul>" +
    "<h3>Préparation</h3><ol class='etapes'>" + r.etapes.map(e => "<li>" + esc(e) + "</li>").join("") + "</ol>" +
    (r.astuce ? '<div class="astuce"><b>Astuce :</b> ' + esc(r.astuce) + "</div>" : "") +
    "<h3>Ma photo du résultat</h3>" +
    (photo ? '<img class="photo-recette" src="' + photo + '" alt="Mon résultat final">' : '<p class="vide">Aucune photo pour le moment.</p>') +
    '<div class="actions">' +
      '<label class="bouton" style="cursor:pointer">📷 ' + (photo ? "Changer la photo" : "Ajouter une photo de mon résultat") + '<input type="file" accept="image/*" hidden data-photo-input="' + esc(cle) + '"></label>' +
      (photo ? '<button class="bouton danger" data-photo-suppr="' + esc(cle) + '">Supprimer la photo</button>' : "") +
    "</div>";
}

function bindCarte(container, r, opts){
  container.querySelectorAll("[data-fav]").forEach(b => b.addEventListener("click", () => {
    toggleFavori(r);
    if (opts && opts.modale) { ouvrirApercu(r, opts.source); }
    else rendreTout();
  }));
  container.querySelectorAll(".selPers").forEach(s => s.addEventListener("change", () => {
    pers = parseInt(s.value, 10) || 4;
    localStorage.setItem("pers-v1", String(pers));
    if (opts && opts.modale && lastApercu) ouvrirApercu(lastApercu.r, lastApercu.source);
    else rendreTout();
  }));
  container.querySelectorAll("[data-fermer]").forEach(b => b.addEventListener("click", fermerModale));
  container.querySelectorAll("[data-suppr-recette]").forEach(b => b.addEventListener("click", () => supprimerRecette(b.dataset.supprRecette)));
  container.querySelectorAll("[data-photo-input]").forEach(inp => inp.addEventListener("change", (ev) => {
    const f = ev.target.files && ev.target.files[0];
    if (f) ajouterPhoto(ev.target.dataset.photoInput, f, () => {
      if (opts && opts.modale && lastApercu) ouvrirApercu(lastApercu.r, lastApercu.source);
      else rendreTout();
    });
    ev.target.value = "";
  }));
  container.querySelectorAll("[data-photo-suppr]").forEach(b => b.addEventListener("click", () => {
    supprimerPhoto(b.dataset.photoSuppr);
    if (opts && opts.modale && lastApercu) ouvrirApercu(lastApercu.r, lastApercu.source);
    else rendreTout();
  }));
}

/* ---------- livre de pâtisseries, photos & fêtes ---------- */

function lireFaites(){ try { return new Set(JSON.parse(localStorage.getItem("livre-faites-v1") || "[]")); } catch(e){ return new Set(); } }
function sauverFaites(f){ try { localStorage.setItem("livre-faites-v1", JSON.stringify(Array.from(f))); } catch(e){} }
function estFaite(pid){ return lireFaites().has(pid); }
function toggleFaite(pid){ const f = lireFaites(); if (f.has(pid)) f.delete(pid); else f.add(pid); sauverFaites(f); }

function lirePhotos(){ try { return JSON.parse(localStorage.getItem("photos-v1") || "{}"); } catch(e){ return {}; } }
function lirePhoto(cle){ return lirePhotos()[cle] || null; }
function sauverPhoto(cle, dataUrl){ const p = lirePhotos(); p[cle] = dataUrl; try { localStorage.setItem("photos-v1", JSON.stringify(p)); return true; } catch(e){ return false; } }
function supprimerPhoto(cle){ const p = lirePhotos(); delete p[cle]; try { localStorage.setItem("photos-v1", JSON.stringify(p)); } catch(e){} }
function ajouterPhoto(cle, file, apres){
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const max = 900;
      const ratio = Math.min(1, max / Math.max(img.width, img.height));
      const w = Math.max(1, Math.round(img.width * ratio));
      const h = Math.max(1, Math.round(img.height * ratio));
      const canvas = document.createElement("canvas");
      canvas.width = w; canvas.height = h;
      canvas.getContext("2d").drawImage(img, 0, 0, w, h);
      const ok = sauverPhoto(cle, canvas.toDataURL("image/jpeg", 0.82));
      if (!ok) alert("Photo trop volumineuse pour le stockage local — réduisez la taille de l'image.");
      if (apres) apres();
    };
    img.onerror = () => alert("Image illisible.");
    img.src = String(reader.result);
  };
  reader.onerror = () => alert("Lecture du fichier impossible.");
  reader.readAsDataURL(file);
}

function trouverPatisserie(pid){ return PATISSERIES.find(p => p.pid === pid) || null; }

function datePaques(year){
  const a = year % 19, b = Math.floor(year / 100), c = year % 100;
  const d = Math.floor(b / 4), e = b % 4;
  const f = Math.floor((b + 8) / 25), g = Math.floor((b - f + 1) / 3);
  const h = (19 * a + b - d - g + 15) % 30;
  const i = Math.floor(c / 4), k = c % 4;
  const l = (32 + 2 * e + 2 * i - h - k) % 7;
  const m = Math.floor((a + 11 * h + 22 * l) / 451);
  const month = Math.floor((h + l - 7 * m + 114) / 31);
  const day = ((h + l - 7 * m + 114) % 31) + 1;
  return new Date(year, month - 1, day);
}
const FETES_META = {
  "jourAn":"Jour de l'an", "saintValentin":"Saint-Valentin", "epiphanie":"Épiphanie", "chandeleur":"Chandeleur",
  "mardiGras":"Mardi gras (Carnaval)", "paques":"Pâques", "lundiPaques":"Lundi de Pâques",
  "cincoDeMayo":"Cinco de Mayo", "travail":"Fête du Travail", "victoire":"Victoire 1945",
  "halloween":"Halloween", "thanksgivingUS":"Thanksgiving (US)", "ascension":"Ascension",
  "pentecote":"Pentecôte", "lundiPentecote":"Lundi de Pentecôte",
  "nationale":"Fête nationale", "assomption":"Assomption",
  "toussaint":"Toussaint", "armistice":"Armistice 1918",
  "noel":"Noël", "saintSylvestre":"Saint-Sylvestre",
  "nouvelAnChinois":"Nouvel an chinois", "diwali":"Diwali",
  "aidFitr":"Aïd el-Fitr", "aidAdha":"Aïd el-Adha",
  "hanouka":"Hanouka", "pessah":"Pessa'h", "nowruz":"Nowruz",
  "holi":"Holi", "chuseok":"Chuseok", "miAutomne":"Fête de la mi-automne",
  "saintPatrice":"Saint-Patrick", "diaMuertos":"Día de Muertos",
  "saintNicolas":"Saint-Nicolas", "roshHashana":"Rosh Hashana",
  "paquesOrthodoxes":"Pâques orthodoxes", "maslenitsa":"Maslenitsa",
  "nauryz":"Nauryz", "enkutatash":"Enkutatash (Nouvel an éthiopien)",
  "festaJunina":"Festa Junina (São João)", "anzacDay":"Anzac Day", "australiaDay":"Australia Day",
  "sabantuy":"Sabantuy", "nardugan":"Nardugan", "tsagaanSar":"Tsagaan Sar",
  "lucia":"Sainte-Lucie (Luciadagen)", "midsommar":"Midsommar",
  "fastelavn":"Fastelavn", "mai17":"17 mai (fête nationale norvégienne)",
  "heritageDay":"Journée du patrimoine (Afrique du Sud)", "senorMilagros":"Señor de los Milagros",
  "fiestasPatrias":"Fiestas Patrias (Chili)", "velitas":"Día de las Velitas",
  "diaTradicion":"Día de la Tradición (Argentine)"
};
/* Pays (ou aire culturelle) d'où vient chaque fête — affiché en pastille */
const FETES_PAYS = {
  "jourAn":"Monde", "saintValentin":"Italie", "epiphanie":"France", "chandeleur":"France",
  "mardiGras":"France", "paques":"Monde chrétien", "lundiPaques":"Monde chrétien",
  "cincoDeMayo":"Mexique", "travail":"France", "victoire":"France",
  "halloween":"Irlande", "thanksgivingUS":"États-Unis", "ascension":"Monde chrétien",
  "pentecote":"Monde chrétien", "lundiPentecote":"Monde chrétien",
  "nationale":"France", "assomption":"France",
  "toussaint":"Monde chrétien", "armistice":"France",
  "noel":"Monde chrétien", "saintSylvestre":"Monde",
  "nouvelAnChinois":"Chine", "diwali":"Inde",
  "aidFitr":"Monde musulman", "aidAdha":"Monde musulman",
  "hanouka":"Israël", "pessah":"Israël", "nowruz":"Iran",
  "holi":"Inde", "chuseok":"Corée", "miAutomne":"Chine",
  "saintPatrice":"Irlande", "diaMuertos":"Mexique",
  "saintNicolas":"Allemagne", "roshHashana":"Israël",
  "paquesOrthodoxes":"Russie", "maslenitsa":"Russie", "nauryz":"Kazakhstan",
  "enkutatash":"Éthiopie", "festaJunina":"Brésil",
  "anzacDay":"Australie", "australiaDay":"Australie",
  "sabantuy":"Russie", "nardugan":"Russie", "tsagaanSar":"Russie",
  "lucia":"Suède", "midsommar":"Suède", "fastelavn":"Danemark", "mai17":"Norvège",
  "heritageDay":"Afrique du Sud", "senorMilagros":"Pérou", "fiestasPatrias":"Chili",
  "velitas":"Colombie", "diaTradicion":"Argentine"
};
/* Dates des fêtes à calendrier lunaire / hégirien / hébraïque (mois 0-indexé) */
const FETES_DATES = {
  "nouvelAnChinois": { 2026:[1,17], 2027:[1,6], 2028:[0,26], 2029:[1,13], 2030:[1,3] },
  "diwali":          { 2026:[10,8], 2027:[9,28], 2028:[9,17], 2029:[10,5], 2030:[9,26] },
  "aidFitr":         { 2026:[2,20], 2027:[2,10], 2028:[1,27], 2029:[1,15], 2030:[1,5] },
  "aidAdha":         { 2026:[4,27], 2027:[4,17], 2028:[4,6], 2029:[3,25], 2030:[3,14] },
  "hanouka":         { 2026:[11,5], 2027:[11,25], 2028:[11,13], 2029:[11,2], 2030:[11,20] },
  "pessah":          { 2026:[3,2], 2027:[3,21], 2028:[3,10], 2029:[2,29], 2030:[3,17] },
  "holi":            { 2026:[2,3], 2027:[2,22], 2028:[2,11], 2029:[2,1], 2030:[2,19] },
  "chuseok":         { 2026:[8,24], 2027:[8,14], 2028:[9,2], 2029:[8,21], 2030:[8,11] },
  "miAutomne":       { 2026:[8,25], 2027:[8,15], 2028:[9,3], 2029:[8,22], 2030:[8,12] },
  "roshHashana":     { 2026:[8,11], 2027:[9,1], 2028:[8,20], 2029:[8,9], 2030:[8,28] },
  "paquesOrthodoxes":{ 2026:[3,12], 2027:[4,2], 2028:[3,16], 2029:[3,8], 2030:[3,28] },
  "maslenitsa":      { 2026:[1,16], 2027:[2,8], 2028:[1,21], 2029:[1,12], 2030:[2,4] },
  "tsagaanSar":      { 2026:[1,18], 2027:[1,7], 2028:[0,26], 2029:[1,13], 2030:[1,3] }
};
function thanksgivingUS(year){
  const d = new Date(year, 10, 1);
  const firstThu = 1 + ((4 - d.getDay() + 7) % 7);
  return new Date(year, 10, firstThu + 21);
}
function fetesPourAnnee(year){
  const p = datePaques(year);
  const J = (m, d, cle, pats) => ({ cle: cle, nom: FETES_META[cle], date: new Date(year, m, d), pats: pats || [] });
  const P = (off, cle, pats) => { const dt = new Date(p.getFullYear(), p.getMonth(), p.getDate()); dt.setDate(dt.getDate() + off); return { cle: cle, nom: FETES_META[cle], date: dt, pats: pats || [] }; };
  const D = (cle, pats) => { const t = FETES_DATES[cle] && FETES_DATES[cle][year]; return t ? { cle: cle, nom: FETES_META[cle], date: new Date(year, t[0], t[1]), pats: pats || [] } : null; };
  const liste = [
    J(0, 1, "jourAn", ["p-vasilopita"]),
    J(0, 26, "australiaDay", ["p-lamingtons"]),
    J(0, 6, "epiphanie", ["p-galette-rois"]),
    J(1, 2, "chandeleur", ["p-crepes"]),
    J(1, 14, "saintValentin", ["p-coeurs-saint-valentin"]),
    P(-47, "mardiGras", ["p-beignets"]),
    P(-49, "fastelavn", ["p-fastelavnsboller"]),
    P(0, "paques", ["p-nid-paques", "p-oeufs-chocolat"]),
    P(1, "lundiPaques", ["p-nid-paques"]),
    J(2, 17, "saintPatrice", ["p-barmbrack"]),
    J(2, 21, "nowruz", ["p-baklava"]),
    J(2, 22, "nauryz", ["p-baursak"]),
    J(3, 25, "anzacDay", ["p-anzac"]),
    J(4, 1, "travail"),
    J(4, 5, "cincoDeMayo", ["p-churros"]),
    J(4, 17, "mai17", ["p-kransekake"]),
    J(4, 8, "victoire"),
    P(39, "ascension"),
    P(49, "pentecote"),
    P(50, "lundiPentecote"),
    J(5, 15, "sabantuy", ["p-chak-chak"]),
    J(5, 24, "midsommar", ["p-jordgubbstarta"]),
    J(5, 24, "festaJunina", ["p-bolo-milho"]),
    J(6, 14, "nationale"),
    J(7, 15, "assomption"),
    J(8, 11, "enkutatash", ["p-himbasha"]),
    J(8, 18, "fiestasPatrias", ["p-sopaipillas"]),
    J(8, 24, "heritageDay", ["p-koeksisters"]),
    J(9, 18, "senorMilagros", ["p-turon-pepa"]),
    J(9, 31, "halloween", ["p-pumpkin-pie"]),
    J(10, 1, "toussaint"),
    J(10, 2, "diaMuertos", ["p-pan-muerto"]),
    J(10, 10, "diaTradicion", ["p-alfajores"]),
    J(10, 11, "armistice"),
    { cle: "thanksgivingUS", nom: FETES_META["thanksgivingUS"], date: thanksgivingUS(year), pats: ["p-pumpkin-pie"] },
    J(11, 6, "saintNicolas", ["p-speculoos"]),
    J(11, 7, "velitas", ["p-bunuelos"]),
    J(11, 13, "lucia", ["p-lussekatter"]),
    J(11, 21, "nardugan", ["p-kosh-tele"]),
    J(11, 25, "noel", ["p-buche-noel", "p-sables-noel", "p-pain-epices", "p-chin-chin"]),
    J(11, 31, "saintSylvestre", ["p-buche-noel"]),
    D("nouvelAnChinois", ["p-nian-gao"]),
    D("diwali", ["p-gulab-jamun"]),
    D("holi", ["p-gujiya"]),
    D("chuseok", ["p-songpyeon"]),
    D("miAutomne", ["p-mooncakes"]),
    D("aidFitr", ["p-maamoul", "p-chebakia", "p-kahk"]),
    D("aidAdha", ["p-maamoul"]),
    D("hanouka", ["p-sufganiot"]),
    D("pessah", ["p-macarons-coco"]),
    D("roshHashana", ["p-gateau-miel"]),
    D("paquesOrthodoxes", ["p-kulich"]),
    D("maslenitsa", ["p-blinis"]),
    D("tsagaanSar", ["p-bortsogi"])
  ].filter(Boolean);
  /* les recettes personnelles rattachées à une fête rejoignent le calendrier des défis */
  lirePerso().forEach(p => (p.fetes || []).forEach(c => {
    const f = liste.find(x => x.cle === c);
    if (f && f.pats.indexOf(p.pid) < 0) f.pats.push(p.pid);
  }));
  /* les pâtisseries supprimées par l'utilisateur quittent le calendrier */
  liste.forEach(f => { f.pats = f.pats.filter(pid => PATISSERIES.some(p => p.pid === pid)); });
  return liste.sort((a, b) => a.date - b.date);
}
function fetesAVenir(n){
  const t = new Date();
  const today = new Date(t.getFullYear(), t.getMonth(), t.getDate());
  const y = today.getFullYear();
  return fetesPourAnnee(y).concat(fetesPourAnnee(y + 1))
    .filter(f => f.date >= today)
    .sort((a, b) => a.date - b.date)
    .slice(0, n || 6);
}
/* Prochaines fêtes qui ont une pâtisserie liée — le calendrier des défis */
function defisAVenir(){
  return fetesAVenir(200).filter(f => f.pats && f.pats.length);
}
function patDuDefi(){
  if (!feteSelection) return null;
  if (feteSelection.pats.indexOf(patPid) < 0) patPid = feteSelection.pats[0];
  return trouverPatisserie(patPid) || trouverPatisserie(feteSelection.pats[0]);
}
function ouvrirApercuPat(p){
  lastApercu = { r: p, source: "livre" };
  ouvrirModale(htmlRecette(p, { modale: true, source: "Livre de pâtisseries" }));
  bindCarte($("modaleContenu"), p, { modale: true, source: "livre" });
}

/* ---------- formulaire d'ajout / modification d'une recette ---------- */
function parserLigneIngredient(l){
  let qte = "", nom = l;
  const m = l.match(/^(\d+(?:[.,]\d+)?(?:\s*\/\s*\d+)?)\s*(.*)$/);
  if (m){
    nom = m[2].trim();
    const mu = nom.match(/^(g|kg|cl|ml|l|cs|cc|c\.\s*à\s*soupe|c\.\s*à\s*café|sachets?|gousses?|pincées?|bottes?|feuilles?|tranches?|boîtes?|paquets?|rouleaux?|pots?|morceaux?|bricks?)\b\s+(.+)$/i);
    if (mu){ qte = (m[1] + " " + mu[1]).replace(/\s+/g, " "); nom = mu[2].trim(); }
    else qte = m[1];
    if (!nom) nom = l;
  }
  return { id: "u-" + slug(nom), qte: qte, nom: nom, rayon: devinerRayon(nom) };
}
function parserIngredients(texte){
  return texte.split(/\r?\n/).map(l => l.trim()).filter(Boolean).map(parserLigneIngredient);
}
function ouvrirFormRecette(p){
  const edit = !!p;
  const fetesOpts = '<option value="">Aucune fête</option>' +
    Object.keys(FETES_META).map(c => '<option value="' + c + '"' + (edit && (p.fetes || []).indexOf(c) >= 0 ? " selected" : "") + ">" + esc(FETES_META[c]) + "</option>").join("");
  ouvrirModale(
    (edit ? '<button class="fermer" data-fermer title="Fermer">✕</button>' : "") +
    "<h2>" + (edit ? "Modifier ma recette" : "Ajouter une recette") + "</h2>" +
    '<div class="sous-titre">Ta recette rejoint le livre, les défis et la recherche par ingrédients.</div>' +
    '<div class="form-edit">' +
      '<label>Nom de la recette *<input type="text" class="champ" id="fNom" value="' + esc(edit ? p.nom : "") + '" placeholder="ex. Tarte de ma grand-mère"></label>' +
      '<div class="ligne3">' +
        '<label>Préparation (min)<input type="number" class="champ" id="fPrep" min="0" value="' + (edit ? p.prep : 15) + '"></label>' +
        '<label>Cuisson (min)<input type="number" class="champ" id="fCuisson" min="0" value="' + (edit ? p.cuisson : 30) + '"></label>' +
        '<label>Personnes<input type="number" class="champ" id="fPers" min="1" value="' + (edit ? p.pers : 4) + '"></label>' +
      "</div>" +
      '<label>Origine (pays, facultatif)<input type="text" class="champ" id="fOrigine" value="' + esc(edit ? p.origine || "" : "") + '" placeholder="ex. France, Grèce…"></label>' +
      '<label>Fête (facultatif — la recette rejoindra le défi correspondant)<select class="champ" id="fFete">' + fetesOpts + "</select></label>" +
      '<label>Ingrédients * — un par ligne, quantité en premier (ex. « 250 g farine », « 2 œufs »)<textarea id="fIngredients" rows="6">' + esc(edit ? p.ingredients.map(i => (i.qte ? i.qte + " " : "") + i.nom).join("\n") : "") + '</textarea></label>' +
      '<label>Préparation * — une étape par ligne<textarea id="fEtapes" rows="5">' + esc(edit ? p.etapes.join("\n") : "") + '</textarea></label>' +
      '<label>Astuce (facultatif)<textarea id="fAstuce" rows="2">' + esc(edit ? p.astuce || "" : "") + '</textarea></label>' +
      '<p class="erreur" id="fErreur"></p>' +
      '<div class="actions">' +
        '<button class="bouton primaire" id="fEnregistrer">💾 Enregistrer</button>' +
        '<button class="bouton" data-fermer>Annuler</button>' +
      "</div>" +
    "</div>"
  );
  $("fEnregistrer").addEventListener("click", () => enregistrerRecette(edit ? p : null));
  $("modaleContenu").querySelectorAll("[data-fermer]").forEach(b => b.addEventListener("click", fermerModale));
}
function enregistrerRecette(p){
  const nom = $("fNom").value.trim();
  const ings = parserIngredients($("fIngredients").value);
  const etapes = $("fEtapes").value.split(/\r?\n/).map(s => s.trim()).filter(Boolean);
  if (!nom || !ings.length || !etapes.length){
    $("fErreur").textContent = "Merci de renseigner le nom, au moins un ingrédient et au moins une étape.";
    return;
  }
  const fete = $("fFete").value;
  const r = {
    rid: p ? p.rid : 2000 + lirePerso().length,
    type: "patisserie",
    origine: $("fOrigine").value.trim(),
    tags: ["pâtisserie"],
    pid: p ? p.pid : "p-perso-" + Date.now().toString(36),
    nom: nom,
    prep: parseInt($("fPrep").value, 10) || 10,
    cuisson: parseInt($("fCuisson").value, 10) || 0,
    pers: parseInt($("fPers").value, 10) || 4,
    fetes: fete ? [fete] : [],
    astuce: $("fAstuce").value.trim(),
    ingredients: ings,
    etapes: etapes,
    perso: true
  };
  const l = lirePerso();
  if (p){ const i = l.findIndex(x => x.pid === p.pid); if (i >= 0) l[i] = r; else l.push(r); }
  else l.push(r);
  sauverPerso(l);
  const j = PATISSERIES.findIndex(x => x.pid === r.pid);
  if (j >= 0) PATISSERIES[j] = r; else PATISSERIES.push(r);
  fermerModale();
  rendreTout();
}
function supprimerRecette(pid){
  const p = trouverPatisserie(pid);
  if (!p) return;
  if (!confirm("Supprimer « " + p.nom + " » de ton livre ? Tu pourras la restaurer depuis l'onglet Livre.")) return;
  if (p.perso) sauverPerso(lirePerso().filter(x => x.pid !== pid));
  const l = lireSupprimees();
  if (!l.some(x => x.pid === pid)) l.push(p);
  sauverSupprimees(l);
  const i = PATISSERIES.findIndex(x => x.pid === pid);
  if (i >= 0) PATISSERIES.splice(i, 1);
  sauverFavoris(lireFavoris().filter(f => f.cle !== cleFav(p)));
  fermerModale();
  rendreTout();
}
function restaurerRecette(pid){
  const l = lireSupprimees();
  const r = l.find(x => x.pid === pid);
  sauverSupprimees(l.filter(x => x.pid !== pid));
  if (r){
    if (r.perso){ const lp = lirePerso(); if (!lp.some(x => x.pid === pid)) lp.push(r); sauverPerso(lp); }
    if (!PATISSERIES.some(x => x.pid === pid)) PATISSERIES.push(r);
  }
  rendreTout();
}
function ouvrirRestauration(){
  const l = lireSupprimees();
  ouvrirModale(
    '<button class="fermer" data-fermer title="Fermer">✕</button>' +
    "<h2>Recettes supprimées</h2>" +
    '<div class="sous-titre">Restaure les recettes que tu veux retrouver dans ton livre.</div>' +
    (l.length
      ? l.map(r =>
        '<div class="fav-item"><div class="fav-corps"><b>' + esc(r.nom) + "</b>" +
        '<span class="fav-date">' + esc(r.origine || "pâtisserie") + "</span></div>" +
        '<button class="bouton" data-restaurer="' + esc(r.pid) + '">♻️ Restaurer</button></div>'
      ).join("")
      : '<p class="vide">Aucune recette supprimée pour le moment.</p>') +
    (l.length ? '<div class="actions"><button class="bouton primaire" id="btnToutRestaurer">♻️ Tout restaurer</button></div>' : "")
  );
  $("modaleContenu").querySelectorAll("[data-fermer]").forEach(b => b.addEventListener("click", fermerModale));
  $("modaleContenu").querySelectorAll("[data-restaurer]").forEach(b => b.addEventListener("click", () => {
    restaurerRecette(b.dataset.restaurer);
    ouvrirRestauration();
  }));
  const tr = $("btnToutRestaurer");
  if (tr) tr.addEventListener("click", () => {
    lireSupprimees().slice().forEach(r => restaurerRecette(r.pid));
    fermerModale();
  });
}

function rendreLivre(){
  const ff = $("filtreFete");
  if (!ff.dataset.rempli){
    const cles = [];
    PATISSERIES.forEach(p => (p.fetes || []).forEach(c => { if (cles.indexOf(c) < 0) cles.push(c); }));
    ff.innerHTML = '<option value="">Toutes les pâtisseries</option>' +
      cles.map(c => '<option value="' + c + '">' + esc(FETES_META[c] || c) + "</option>").join("");
    ff.dataset.rempli = "1";
    ff.addEventListener("change", rendreLivre);
  }
  const liste = PATISSERIES.filter(p => !ff.value || (p.fetes || []).indexOf(ff.value) >= 0);
  const faites = lireFaites();
  const nbFaites = liste.filter(p => faites.has(p.pid)).length;
  $("nbLivre").textContent = nbFaites + " / " + liste.length + " faite(s) — " + PATISSERIES.length + " pâtisseries au total";
  $("listeLivre").innerHTML = (liste.map(p => {
    const photo = lirePhoto(cleFav(p));
    return '<div class="resultat livre-item' + (faites.has(p.pid) ? " faite" : "") + '">' +
      '<div class="livre-haut">' +
        '<label class="article coche-livre"><input type="checkbox" data-faite="' + p.pid + '"' + (faites.has(p.pid) ? " checked" : "") + '><span><b>faite ✓</b></span></label>' +
        '<h3><a data-apercu-p="' + p.pid + '">' + esc(p.nom) + "</a></h3>" +
      "</div>" +
      '<div class="badges">' +
        (p.perso ? '<span class="badge">✍️ ma recette</span>' : "") +
        (p.fetes || []).map(c => '<span class="badge tag">🎉 ' + esc(FETES_META[c] || c) + "</span>").join("") +
        '<span class="badge cuisson">Cuisson : ' + p.cuisson + " min</span>" +
        '<span class="badge">Prépa : ' + p.prep + " min</span>" +
      "</div>" +
      (photo ? '<img class="photo-recette" src="' + photo + '" alt="Mon résultat">' : "") +
      '<div class="actions">' +
        '<button class="bouton" data-apercu-p="' + p.pid + '">Voir la recette</button>' +
        '<button class="bouton etoile' + (estFavori(p) ? " actif" : "") + '" data-favr-p="' + p.pid + '">' + (estFavori(p) ? "★" : "☆") + "</button>" +
        '<button class="bouton" data-selp-p="' + p.pid + '" title="Ajouter à une sélection">🗂</button>' +
        (p.perso ? '<button class="bouton" data-edit-p="' + p.pid + '">✏️ Modifier</button>' : "") +
        '<button class="bouton danger" data-suppr-p="' + p.pid + '" title="Supprimer de mon livre">🗑</button>' +
      "</div></div>";
  }).join("")) || '<p class="vide">Aucune pâtisserie pour ce filtre.</p>';
  $("listeLivre").querySelectorAll("[data-faite]").forEach(c => c.addEventListener("change", (ev) => {
    toggleFaite(ev.target.dataset.faite);
    rendreLivre();
  }));
  $("listeLivre").querySelectorAll("[data-apercu-p]").forEach(b => b.addEventListener("click", () => {
    const p = trouverPatisserie(b.dataset.apercuP);
    if (p) ouvrirApercuPat(p);
  }));
  $("listeLivre").querySelectorAll("[data-favr-p]").forEach(b => b.addEventListener("click", (ev) => {
    const p = trouverPatisserie(b.dataset.favrP);
    if (p){ toggleFavori(p); ev.target.classList.toggle("actif", estFavori(p)); ev.target.textContent = estFavori(p) ? "★" : "☆"; }
  }));
  $("listeLivre").querySelectorAll("[data-edit-p]").forEach(b => b.addEventListener("click", () => {
    const p = trouverPatisserie(b.dataset.editP);
    if (p) ouvrirFormRecette(p);
  }));
  $("listeLivre").querySelectorAll("[data-suppr-p]").forEach(b => b.addEventListener("click", () => {
    supprimerRecette(b.dataset.supprP);
  }));
  $("listeLivre").querySelectorAll("[data-selp-p]").forEach(b => b.addEventListener("click", () => {
    ouvrirChoixSelection(b.dataset.selpP);
  }));
  const suppr = lireSupprimees();
  $("zoneSuppr").innerHTML = suppr.length
    ? '<button class="bouton" id="btnRestaurer">♻️ ' + suppr.length + " recette" + (suppr.length > 1 ? "s" : "") + " supprimée" + (suppr.length > 1 ? "s" : "") + " — restaurer</button>"
    : "";
  const br = $("btnRestaurer");
  if (br) br.addEventListener("click", ouvrirRestauration);
}

/* ---------- modale ---------- */
function ouvrirModale(html){ $("modaleContenu").innerHTML = html; $("modale").classList.remove("cache"); }
function fermerModale(){ $("modale").classList.add("cache"); }
function ouvrirApercu(r, source){
  lastApercu = { r: r, source: source };
  ouvrirModale(htmlRecette(r, {modale: true, source: source}));
  bindCarte($("modaleContenu"), r, {modale: true, source: source});
}

/* ---------- vue "Mes Défis" : calendrier des fêtes du monde ---------- */
function rendreBande(){
  const el = $("bandeJours");
  el.innerHTML = "";
  const fs = defisAVenir();
  if (!fs.some(f => feteSelection && f.cle === feteSelection.cle && f.date.getTime() === feteSelection.date.getTime())){
    feteSelection = fs[0] || null;
    patPid = feteSelection ? feteSelection.pats[0] : null;
  }
  const t = new Date();
  const today = new Date(t.getFullYear(), t.getMonth(), t.getDate());
  fs.forEach(f => {
    const p = trouverPatisserie(f.pats[0]);
    const actif = feteSelection && f.cle === feteSelection.cle && f.date.getTime() === feteSelection.date.getTime();
    const nbJours = Math.round((f.date - today) / UN_JOUR);
    const div = document.createElement("div");
    div.className = "jour" + (actif ? " actif" : "");
    div.innerHTML =
      '<div class="j">' + esc(f.nom) + '</div>' +
      '<div class="n">' + f.date.toLocaleDateString("fr-FR", { day: "numeric", month: "short" }) + '</div>' +
      '<div class="plat" title="' + esc(p ? p.nom : "") + '">' + esc(p ? p.nom.split(",")[0] : "—") + '</div>' +
      '<span class="pastille pays">' + esc(FETES_PAYS[f.cle] || "") + '</span>' +
      (nbJours <= 0 ? '<span class="pastille">aujourd\'hui 🎉</span>' : '<span class="pastille">J-' + nbJours + '</span>');
    div.addEventListener("click", () => { feteSelection = f; patPid = f.pats[0]; rendreTout(); });
    el.appendChild(div);
  });
}

function rendreRecetteJour(){
  const el = $("recette");
  const f = feteSelection;
  const p = patDuDefi();
  if (!f || !p){
    el.innerHTML = '<h2>Mes Défis</h2><p class="vide">Aucune fête à venir avec une pâtisserie pour le moment.</p>';
    return;
  }
  el.innerHTML =
    '<div class="fete-jour">🎯 <b>Défi : ' + esc(f.nom) + '</b> — ' + formatDate(f.date) +
    ' <span class="pastille pays">' + esc(FETES_PAYS[f.cle] || "") + '</span></div>' +
    (f.pats.length > 1
      ? '<div class="actions" style="margin:10px 0 0">' + f.pats.map(pid => {
          const pp = trouverPatisserie(pid);
          return pp ? '<button class="chip-fete' + (pid === patPid ? " actif" : "") + '" data-pat-pid="' + pid + '">' + esc(pp.nom) + "</button>" : "";
        }).filter(Boolean).join(" ") + "</div>"
      : "") +
    htmlRecette(p, { source: f.nom });
  bindCarte(el, p, {});
  el.querySelectorAll("[data-pat-pid]").forEach(b => b.addEventListener("click", () => {
    patPid = b.dataset.patPid;
    rendreTout();
  }));
}

/* ---------- liste de courses du défi ---------- */
function cleCoursesDefi(p){ return "courses-defi-" + p.pid; }
function lireCoursesDefi(p){ try { return JSON.parse(localStorage.getItem(cleCoursesDefi(p)) || "null"); } catch(e){ return null; } }
function sauverCoursesDefi(p, v){ localStorage.setItem(cleCoursesDefi(p), JSON.stringify(v)); }

function rendreCourses(){
  const f = feteSelection;
  const p = patDuDefi();
  const el = $("courses");
  if (!f || !p){ el.innerHTML = ""; return; }
  const coche = lireCoursesDefi(p) || p.ingredients.map(() => false);
  while (coche.length < p.ingredients.length) coche.push(false);

  const groupes = {};
  p.ingredients.forEach((ing, i) => { (groupes[ing.rayon] = groupes[ing.rayon] || []).push({ing: ing, i: i}); });

  let html =
    '<div class="carte">' +
    "<h2>Liste de courses du défi</h2>" +
    '<div class="sous-titre">Pour <b>' + esc(f.nom) + "</b> — " + formatDate(f.date) + " :<br><i>" + esc(p.nom) + "</i></div>" +
    '<span class="progression" id="prog"></span><div id="rayons">';
  RAYON_ORDRE.forEach(rayon => {
    if (!groupes[rayon]) return;
    html += '<div class="rayon"><h4>' + RAYONS[rayon] + "</h4>";
    groupes[rayon].forEach(g => {
      const id = "c-" + g.i;
      html += '<label class="article' + (coche[g.i] ? " coche" : "") + '" for="' + id + '">' +
        '<input type="checkbox" id="' + id + '"' + (coche[g.i] ? " checked" : "") + ">" +
        "<span>" + qteHtml(g.ing, p) + esc(g.ing.nom) + "</span></label>";
    });
    html += "</div>";
  });
  html += "</div>" +
    '<div class="actions">' +
      '<button class="bouton" id="toutCocher">Tout cocher</button>' +
      '<button class="bouton" id="toutDecocher">Tout décocher</button>' +
      '<button class="bouton primaire" id="imprimer">Imprimer la liste</button>' +
    "</div>" +
    "</div>";
  el.innerHTML = html;

  const majProg = () => {
    const n = coche.filter(Boolean).length;
    $("prog").textContent = n + " / " + coche.length + " articles cochés";
  };
  majProg();
  p.ingredients.forEach((ing, i) => {
    $("c-" + i).addEventListener("change", (ev) => {
      coche[i] = ev.target.checked; sauverCoursesDefi(p, coche);
      ev.target.closest(".article").classList.toggle("coche", coche[i]); majProg();
    });
  });
  $("toutCocher").addEventListener("click", () => {
    coche.fill(true); sauverCoursesDefi(p, coche);
    document.querySelectorAll("#rayons input").forEach(c => { c.checked = true; c.closest(".article").classList.add("coche"); });
    majProg();
  });
  $("toutDecocher").addEventListener("click", () => {
    coche.fill(false); sauverCoursesDefi(p, coche);
    document.querySelectorAll("#rayons input").forEach(c => { c.checked = false; c.closest(".article").classList.remove("coche"); });
    majProg();
  });
  $("imprimer").addEventListener("click", () => window.print());
}

/* ---------- vue "Favoris" ---------- */
function rendreFavoris(){
  const f = lireFavoris();
  const el = $("listeFavoris");
  if (!f.length){
    el.innerHTML = '<p class="vide">Aucune recette en favori pour le moment — ajoute-en avec ☆ sur n\'importe quelle recette.</p>';
    return;
  }
  el.innerHTML = f.map((x, i) =>
    '<div class="fav-item">' +
      '<input type="checkbox" class="sel-fav" data-i="' + i + '"' + (selFav.has(i) ? " checked" : "") + ">" +
      '<div class="fav-corps" data-voir="' + i + '"><b>' + esc(x.nom) + '</b>' +
      '<span class="fav-date">ajoutée le ' + new Date(x.ajouteLe).toLocaleDateString("fr-FR") +
      " — cuisson " + x.recette.cuisson + " min</span></div>" +
    "</div>").join("");
  el.querySelectorAll(".sel-fav").forEach(c => c.addEventListener("change", (ev) => {
    const i = parseInt(ev.target.dataset.i, 10);
    ev.target.checked ? selFav.add(i) : selFav.delete(i);
  }));
  el.querySelectorAll("[data-voir]").forEach(dv => dv.addEventListener("click", () => {
    const x = lireFavoris()[parseInt(dv.dataset.voir, 10)];
    if (x) ouvrirApercu(x.recette, "favori");
  }));
}
$("selTout").addEventListener("click", () => {
  lireFavoris().forEach((x, i) => selFav.add(i));
  document.querySelectorAll(".sel-fav").forEach(c => { c.checked = true; });
});
$("selRien").addEventListener("click", () => {
  selFav.clear();
  document.querySelectorAll(".sel-fav").forEach(c => { c.checked = false; });
});
$("supprSel").addEventListener("click", () => {
  if (!selFav.size) return;
  if (!confirm("Supprimer " + selFav.size + " recette(s) des favoris ?")) return;
  const f = lireFavoris().filter((x, i) => !selFav.has(i));
  sauverFavoris(f); selFav.clear(); majCompteur(); rendreFavoris();
});

/* ---------- vue "Recherche par ingrédients" ---------- */
function lireDispo(){ try { return new Set(JSON.parse(localStorage.getItem("dispo-v1") || "[]")); } catch(e){ return new Set(); } }
function sauverDispo(){ localStorage.setItem("dispo-v1", JSON.stringify(Array.from(dispo))); }

function construireDispo(pool){
  const map = {};
  pool.forEach(r => r.ingredients.forEach(i => {
    if (i.base) return;
    if (!map[i.id]) map[i.id] = {
      id: i.id,
      nom: (CATALOG[i.id] ? CATALOG[i.id][0] : i.nom),
      rayon: i.rayon || devinerRayon(i.nom)
    };
  }));
  return Object.values(map).sort((a, b) =>
    RAYON_ORDRE.indexOf(a.rayon) - RAYON_ORDRE.indexOf(b.rayon) || a.nom.localeCompare(b.nom));
}

function trouverParRid(rid){
  if (RECETTES[rid] && RECETTES[rid].rid === rid) return RECETTES[rid];
  return PATISSERIES.find(p => p.rid === rid) || null;
}

function rendreDispo(pool, sfx){
  sfx = sfx || "";
  const filtre = (sfx === "P" ? filtreDispoP : filtreDispo).toLowerCase();
  const items = construireDispo(pool).filter(i => !filtre || i.nom.toLowerCase().includes(filtre));
  const parRayon = {};
  items.forEach(i => { (parRayon[i.rayon] = parRayon[i.rayon] || []).push(i); });
  let html = "";
  RAYON_ORDRE.forEach(rayon => {
    if (!parRayon[rayon]) return;
    html += '<details class="groupe-rayon" open><summary>' + RAYONS[rayon] + " (" + parRayon[rayon].length + ")</summary><div class='corps'>";
    parRayon[rayon].forEach(i => {
      html += '<label class="article' + (dispo.has(i.id) ? " coche" : "") + '">' +
        '<input type="checkbox" data-id="' + esc(i.id) + '"' + (dispo.has(i.id) ? " checked" : "") + ">" +
        "<span>" + esc(i.nom) + "</span></label>";
    });
    html += "</div></details>";
  });
  $("dispo" + sfx).innerHTML = html || '<p class="vide">Aucun ingrédient ne correspond au filtre.</p>';
  $("dispo" + sfx).querySelectorAll("input[data-id]").forEach(c => c.addEventListener("change", (ev) => {
    const id = ev.target.dataset.id;
    ev.target.checked ? dispo.add(id) : dispo.delete(id);
    sauverDispo();
    ev.target.closest(".article").classList.toggle("coche", ev.target.checked);
    rendreResultats(pool, sfx);
  }));
}

function rendreResultats(pool, sfx){
  sfx = sfx || "";
  let res = pool.map(r => ({ r: r, manquants: r.ingredients.filter(i => !i.base && !dispo.has(i.id)) }))
    .sort((a, b) => a.manquants.length - b.manquants.length || a.r.ingredients.length - b.r.ingredients.length);
  const stricte = $("stricte" + sfx) && $("stricte" + sfx).checked;
  if (stricte) res = res.filter(x => x.manquants.length === 0);
  const parfaites = res.filter(x => x.manquants.length === 0).length;
  $("nbResultats" + sfx).textContent = dispo.size + " ingrédient(s) dispo — " + parfaites + " recette(s) réalisable(s) sans rien manquer";
  const top = res.slice(0, 60);
  $("resultats" + sfx).innerHTML = top.map(x => {
    const m = x.manquants;
    return '<div class="resultat">' +
      '<h3><a data-apercu="' + x.r.rid + '">' + esc(x.r.nom) + "</a></h3>" +
      htmlBadges(x.r) +
      (m.length === 0
        ? '<span class="manque ok">✔ tout est disponible</span>'
        : '<span class="manque ko">il manque ' + m.length + " ingrédient" + (m.length > 1 ? "s" : "") + "</span>" +
          '<div class="etiquettes">' + m.slice(0, 8).map(i => esc(CATALOG[i.id] ? CATALOG[i.id][0] : i.nom)).join(", ") + (m.length > 8 ? "…" : "") + "</div>") +
      '<div class="actions">' +
        '<button class="bouton" data-apercu="' + x.r.rid + '">Voir la recette</button>' +
        '<button class="bouton etoile' + (estFavori(x.r) ? " actif" : "") + '" data-favr="' + x.r.rid + '">' +
          (estFavori(x.r) ? "★" : "☆") + "</button>" +
        '<button class="bouton danger" data-suppr-r="' + esc(x.r.pid) + '" title="Supprimer de mon livre">🗑</button>' +
      "</div></div>";
  }).join("");
  $("resultats" + sfx).querySelectorAll("[data-apercu]").forEach(b => b.addEventListener("click", () => {
    const r = trouverParRid(parseInt(b.dataset.apercu, 10));
    if (r) ouvrirApercu(r, "recherche");
  }));
  $("resultats" + sfx).querySelectorAll("[data-favr]").forEach(b => b.addEventListener("click", (ev) => {
    const r = trouverParRid(parseInt(b.dataset.favr, 10));
    if (r){ toggleFavori(r); ev.target.classList.toggle("actif", estFavori(r));
      ev.target.textContent = estFavori(r) ? "★" : "☆"; }
  }));
  $("resultats" + sfx).querySelectorAll("[data-suppr-r]").forEach(b => b.addEventListener("click", () => {
    supprimerRecette(b.dataset.supprR);
  }));
}

/* ---------- export / import des données ---------- */
function exporterDonnees(){
  const data = {
    app: "recette-du-jour", version: 1, exporteLe: new Date().toISOString(),
    favoris: lireFavoris(),
    edits: lireEdits(),
    courses: {},
    dispo: Array.from(dispo),
    faites: Array.from(lireFaites()),
    photos: lirePhotos(),
    perso: lirePerso(),
    selections: lireSelections(),
    supprimees: lireSupprimees(),
    planning: lirePlanning()
  };
  for (let i = 0; i < localStorage.length; i++){
    const k = localStorage.key(i);
    if (k && k.indexOf("courses-") === 0) data.courses[k] = localStorage.getItem(k);
  }
  const blob = new Blob([JSON.stringify(data, null, 2)], {type: "application/json"});
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "recette-du-jour-donnees.json";
  document.body.appendChild(a);
  a.click();
  a.remove();
  URL.revokeObjectURL(a.href);
}
function importerDonnees(file){
  const reader = new FileReader();
  reader.onload = () => {
    try {
      const data = JSON.parse(reader.result);
      if (!data || data.app !== "recette-du-jour") throw new Error("fichier non reconnu (app ≠ recette-du-jour)");
      if (!confirm("Importer ces données ? Les favoris importés seront ajoutés aux tiens, les autres données remplacées.")) return;
      if (Array.isArray(data.favoris)){
        const f = lireFavoris();
        const cles = new Set(f.map(x => x.cle));
        data.favoris.forEach(x => { if (x && x.cle && !cles.has(x.cle)) f.push(x); });
        sauverFavoris(f);
      }
      if (data.edits && typeof data.edits === "object"){
        localStorage.setItem("edit-v1", JSON.stringify(Object.assign({}, lireEdits(), data.edits)));
      }
      if (data.courses && typeof data.courses === "object"){
        Object.keys(data.courses).forEach(k => localStorage.setItem(k, JSON.stringify(data.courses[k])));
      }
      if (Array.isArray(data.dispo)){ data.dispo.forEach(id => dispo.add(id)); sauverDispo(); }
      if (Array.isArray(data.faites)){ const f = lireFaites(); data.faites.forEach(x => f.add(x)); sauverFaites(f); }
      if (Array.isArray(data.perso)){
        const l = lirePerso();
        const pids = new Set(l.map(x => x.pid));
        data.perso.forEach(x => { if (x && x.pid && !pids.has(x.pid)) l.push(x); });
        sauverPerso(l);
        l.forEach(x => { if (!PATISSERIES.some(y => y.pid === x.pid)) PATISSERIES.push(x); });
      }
      if (Array.isArray(data.selections)){
        const l = lireSelections();
        const ids = new Set(l.map(x => x.id));
        data.selections.forEach(x => { if (x && x.id && !ids.has(x.id)) l.push(x); });
        sauverSelections(l);
      }
      if (Array.isArray(data.supprimees)){
        const l = lireSupprimees();
        const pids = new Set(l.map(x => x.pid));
        data.supprimees.forEach(x => { if (x && x.pid && !pids.has(x.pid)) l.push(x); });
        sauverSupprimees(l);
        l.forEach(r => { const i = PATISSERIES.findIndex(p => p.pid === r.pid); if (i >= 0) PATISSERIES.splice(i, 1); });
      }
      if (data.planning && typeof data.planning === "object"){
        const pl = lirePlanning();
        Object.keys(data.planning).forEach(k => { pl[k] = data.planning[k]; });
        sauverPlanning(pl);
      }
      if (data.photos && typeof data.photos === "object"){ const p = lirePhotos(); Object.keys(data.photos).forEach(k => { p[k] = data.photos[k]; }); try { localStorage.setItem("photos-v1", JSON.stringify(p)); } catch(e){} }
      selFav.clear(); majCompteur(); rendreTout();
      alert("Données importées ✔");
    } catch(e){ alert("Import impossible : " + e.message); }
  };
  reader.readAsText(file);
}

/* ---------- vue "ToDo" : liste de courses des ingrédients des pâtisseries ---------- */

function lireTodoRecettes(){ try { return new Set(JSON.parse(localStorage.getItem("todo-recettes-v1") || "[]")); } catch(e){ return new Set(); } }
function sauverTodoRecettes(s){ try { localStorage.setItem("todo-recettes-v1", JSON.stringify(Array.from(s))); } catch(e){} }
function toggleTodoRecette(pid){ const s = lireTodoRecettes(); if (s.has(pid)) s.delete(pid); else s.add(pid); sauverTodoRecettes(s); }
function lireTodoCoche(){ try { return JSON.parse(localStorage.getItem("todo-coche-v1") || "{}"); } catch(e){ return {}; } }
function sauverTodoCoche(c){ try { localStorage.setItem("todo-coche-v1", JSON.stringify(c)); } catch(e){} }

function ingredientsTodo(){
  const sel = lireTodoRecettes();
  const map = {};
  PATISSERIES.filter(p => sel.has(p.pid)).forEach(p => {
    p.ingredients.forEach(i => {
      if (!map[i.id]) map[i.id] = { id: i.id, nom: (CATALOG[i.id] ? CATALOG[i.id][0] : i.nom), rayon: i.rayon || devinerRayon(i.nom), base: !!i.base, lignes: [] };
      map[i.id].lignes.push({ qte: qteScalee(i.qte, p.pers), recette: p.nom.split(",")[0] });
    });
  });
  return Object.values(map);
}

function majProgTodo(){
  const total = $("coursesTodo").querySelectorAll("input[data-ing]").length;
  const coche = lireTodoCoche();
  const n = Object.keys(coche).filter(k => coche[k]).length;
  $("nbIngTodo").textContent = total ? (n + " / " + total + " articles cochés — " + pers + " pers.") : "";
}

function rendreToDo(){
  const el = $("listeTodoRecettes");
  const sel = lireTodoRecettes();
  $("nbTodoRecettes").textContent = sel.size + " / " + PATISSERIES.length + " pâtisserie(s) sélectionnée(s)";
  el.innerHTML = PATISSERIES.map(p =>
    '<div class="fav-item">' +
      '<input type="checkbox" data-todo-pid="' + p.pid + '"' + (sel.has(p.pid) ? " checked" : "") + ">" +
      '<div class="fav-corps" data-apercu-p="' + p.pid + '"><b>' + esc(p.nom) + '</b>' +
      '<span class="fav-date">' + (p.fetes || []).map(c => "🎉 " + (FETES_META[c] || c)).join(" · ") + "</span></div>" +
    "</div>").join("");
  el.querySelectorAll("[data-todo-pid]").forEach(c => c.addEventListener("change", (ev) => {
    toggleTodoRecette(ev.target.dataset.todoPid);
    rendreToDo();
  }));
  el.querySelectorAll("[data-apercu-p]").forEach(b => b.addEventListener("click", () => {
    const p = trouverPatisserie(b.dataset.apercuP);
    if (p) ouvrirApercuPat(p);
  }));

  const coche = lireTodoCoche();
  const ings = ingredientsTodo();
  const nonBase = ings.filter(i => !i.base);
  let html = "";
  if (!sel.size) html = '<p class="vide">Coche des pâtisseries ci-dessus pour générer la liste de courses.</p>';
  RAYON_ORDRE.forEach(rayon => {
    const items = nonBase.filter(i => (i.rayon || "epicerie") === rayon).sort((a, b) => a.nom.localeCompare(b.nom));
    if (!items.length) return;
    html += '<div class="rayon"><h4>' + (RAYONS[rayon] || rayon) + " (" + items.length + ")</h4>";
    items.forEach(i => {
      const id = "t-" + i.id;
      const cocheItem = !!coche[i.id];
      html += '<label class="article' + (cocheItem ? " coche" : "") + '" for="' + id + '">' +
        '<input type="checkbox" id="' + id + '" data-ing="' + esc(i.id) + '"' + (cocheItem ? " checked" : "") + ">" +
        "<span>" + i.lignes.map(l => (l.qte ? "<b>" + esc(l.qte) + "</b> " : "") + esc(i.nom) + ' <i style="color:var(--doux);font-size:.85em">(' + esc(l.recette) + ")</i>").join(" ; ") + "</span></label>";
    });
    html += "</div>";
  });
  $("coursesTodo").innerHTML = html;
  $("coursesTodo").querySelectorAll("input[data-ing]").forEach(c => c.addEventListener("change", (ev) => {
    coche[ev.target.dataset.ing] = ev.target.checked; sauverTodoCoche(coche);
    ev.target.closest(".article").classList.toggle("coche", ev.target.checked);
    majProgTodo();
  }));
  majProgTodo();
}

function exporterTodo(){
  const sel = lireTodoRecettes();
  const ings = ingredientsTodo();
  const nonBase = ings.filter(i => !i.base);
  const lignes = ["REBAKE — ToDo pâtisseries (" + sel.size + " recette(s), " + pers + " pers.)", ""];
  RAYON_ORDRE.forEach(rayon => {
    const items = nonBase.filter(i => (i.rayon || "epicerie") === rayon).sort((a, b) => a.nom.localeCompare(b.nom));
    if (!items.length) return;
    lignes.push("== " + (RAYONS[rayon] || rayon).toUpperCase() + " ==");
    items.forEach(i => lignes.push("- " + i.lignes.map(l => (l.qte ? l.qte + " " : "") + i.nom + " (" + l.recette + ")").join(" ; ")));
    lignes.push("");
  });
  const blob = new Blob([lignes.join("\n")], { type: "text/plain;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "todo-patisseries.txt";
  document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

/* ---------- vue "Mes sélections" : regroupements personnalisés ---------- */
function lireSelections(){ try { return JSON.parse(localStorage.getItem("selections-v1") || "[]"); } catch(e){ return []; } }
function sauverSelections(l){ localStorage.setItem("selections-v1", JSON.stringify(l)); }
function trouverSelection(id){ return lireSelections().find(s => s.id === id) || null; }
function creerSelection(nom, pid){
  const l = lireSelections();
  const s = { id: "s-" + Date.now().toString(36), nom: nom, pids: pid ? [pid] : [], creeLe: Date.now() };
  l.push(s);
  sauverSelections(l);
  return s;
}
function toggleDansSelection(sid, pid){
  const l = lireSelections();
  const s = l.find(x => x.id === sid);
  if (!s) return;
  const i = s.pids.indexOf(pid);
  if (i >= 0) s.pids.splice(i, 1); else s.pids.push(pid);
  sauverSelections(l);
}
function renommerSelection(sid){
  const s = trouverSelection(sid);
  if (!s) return;
  const nom = prompt("Nouveau nom de la sélection :", s.nom);
  if (!nom || !nom.trim()) return;
  const l = lireSelections();
  l.find(x => x.id === sid).nom = nom.trim();
  sauverSelections(l);
  rendreTout();
}
function supprimerSelection(sid){
  const s = trouverSelection(sid);
  if (!s) return;
  if (!confirm("Supprimer la sélection « " + s.nom + " » ? Les recettes ne sont pas supprimées du livre.")) return;
  sauverSelections(lireSelections().filter(x => x.id !== sid));
  rendreTout();
}
function selectionVersToDo(sid){
  const s = trouverSelection(sid);
  if (!s || !s.pids.length) return;
  const actuelle = lireTodoRecettes();
  if (actuelle.size && !confirm("Remplacer les pâtisseries cochées dans le ToDo par celles de la sélection « " + s.nom + " » ?")) return;
  sauverTodoRecettes(new Set(s.pids));
  vue = "todo";
  rendreTout();
  window.scrollTo({ top: 0 });
}
function rendreSelections(){
  const el = $("listeSelections");
  const sels = lireSelections();
  if (!sels.length){
    el.innerHTML = '<div class="carte"><p class="vide">Aucune sélection pour le moment — crée ta première ci-dessus, ou depuis n\'importe quelle recette du livre (bouton 🗂).</p></div>';
    return;
  }
  el.innerHTML = sels.map(s => {
    const items = s.pids.map(pid => {
      const p = trouverPatisserie(pid);
      if (!p) return "";
      return '<div class="fav-item">' +
        '<div class="fav-corps" data-apercu-p="' + pid + '"><b>' + esc(p.nom) + "</b>" +
        '<span class="fav-date">' + esc(p.origine || "pâtisserie") + " · prépa " + p.prep + " min</span></div>" +
        '<button class="bouton" data-retirer="' + esc(s.id) + "|" + esc(pid) + '" title="Retirer de la sélection">✕</button>' +
        "</div>";
    }).join("");
    const absentes = PATISSERIES.filter(p => s.pids.indexOf(p.pid) < 0);
    return '<div class="carte">' +
      '<div class="js-head">' +
        "<h2>⭐ " + esc(s.nom) + ' <span class="progression">' + s.pids.length + " pâtisserie" + (s.pids.length > 1 ? "s" : "") + "</span></h2>" +
        '<div class="actions" style="margin-top:0">' +
          '<button class="bouton" data-ren-sel="' + esc(s.id) + '">✏️ Renommer</button>' +
          '<button class="bouton primaire" data-courses-sel="' + esc(s.id) + '">🛒 Liste de courses</button>' +
          '<button class="bouton danger" data-suppr-sel="' + esc(s.id) + '">🗑 Supprimer</button>' +
        "</div>" +
      "</div>" +
      (items || '<p class="vide">Sélection vide — ajoute des pâtisseries ci-dessous ou depuis le livre (bouton 🗂).</p>') +
      (absentes.length
        ? '<div class="actions">' +
          '<label class="lbl-pers">Ajouter&nbsp;: <select class="selPers selAjout" data-sel="' + esc(s.id) + '">' +
            absentes.map(p => '<option value="' + esc(p.pid) + '">' + esc(p.nom) + "</option>").join("") +
          "</select></label>" +
          '<button class="bouton" data-ajout-sel="' + esc(s.id) + '">➕ Ajouter</button>' +
        "</div>"
        : "") +
      "</div>";
  }).join("");
  el.querySelectorAll("[data-apercu-p]").forEach(b => b.addEventListener("click", () => {
    const p = trouverPatisserie(b.dataset.apercuP);
    if (p) ouvrirApercuPat(p);
  }));
  el.querySelectorAll("[data-retirer]").forEach(b => b.addEventListener("click", () => {
    const parts = b.dataset.retirer.split("|");
    toggleDansSelection(parts[0], parts[1]);
    rendreTout();
  }));
  el.querySelectorAll("[data-ren-sel]").forEach(b => b.addEventListener("click", () => renommerSelection(b.dataset.renSel)));
  el.querySelectorAll("[data-suppr-sel]").forEach(b => b.addEventListener("click", () => supprimerSelection(b.dataset.supprSel)));
  el.querySelectorAll("[data-courses-sel]").forEach(b => b.addEventListener("click", () => selectionVersToDo(b.dataset.coursesSel)));
  el.querySelectorAll("[data-ajout-sel]").forEach(b => b.addEventListener("click", () => {
    const sel = b.parentElement.querySelector(".selAjout");
    if (sel && sel.value) { toggleDansSelection(b.dataset.ajoutSel, sel.value); rendreTout(); }
  }));
}
/* modale « ajouter à une sélection » depuis le livre */
function ouvrirChoixSelection(pid){
  const p = trouverPatisserie(pid);
  if (!p) return;
  const sels = lireSelections();
  ouvrirModale(
    '<button class="fermer" data-fermer title="Fermer">✕</button>' +
    "<h2>Ajouter à une sélection</h2>" +
    '<div class="sous-titre">' + esc(p.nom) + " — coche ou décoche tes sélections :</div>" +
    '<div class="actions" style="margin-top:4px">' +
    (sels.length
      ? sels.map(s => '<button class="bouton' + (s.pids.indexOf(pid) >= 0 ? " primaire" : "") + '" data-toggle-sel="' + esc(s.id) + '">' + (s.pids.indexOf(pid) >= 0 ? "✓ " : "") + esc(s.nom) + " (" + s.pids.length + ")</button>").join(" ")
      : '<p class="vide">Aucune sélection pour le moment — crée la première ci-dessous.</p>') +
    "</div>" +
    '<div class="actions" style="margin-top:12px">' +
      '<input type="text" id="nomNouvelleSel" class="champ" placeholder="Nom de la nouvelle sélection" style="max-width:260px;margin:0">' +
      '<button class="bouton primaire" id="btnNouvelleSel">➕ Créer et ajouter</button>' +
    "</div>"
  );
  $("modaleContenu").querySelectorAll("[data-fermer]").forEach(b => b.addEventListener("click", fermerModale));
  $("modaleContenu").querySelectorAll("[data-toggle-sel]").forEach(b => b.addEventListener("click", () => {
    toggleDansSelection(b.dataset.toggleSel, pid);
    ouvrirChoixSelection(pid);
  }));
  $("btnNouvelleSel").addEventListener("click", () => {
    const nom = $("nomNouvelleSel").value.trim();
    if (!nom) return;
    creerSelection(nom, pid);
    ouvrirChoixSelection(pid);
  });
}

/* ---------- vue "Mon Planning" : ce que je cuisine les prochains jours ---------- */
function lirePlanning(){ try { return JSON.parse(localStorage.getItem("planning-v1") || "{}"); } catch(e){ return {}; } }
function sauverPlanning(p){ localStorage.setItem("planning-v1", JSON.stringify(p)); }
function cleDate(d){ return d.getFullYear() + "-" + (d.getMonth() + 1) + "-" + d.getDate(); }

function rendrePlanning(){
  const el = $("listePlanning");
  const plan = lirePlanning();
  const t = new Date();
  const nb = Object.keys(plan).filter(k => plan[k]).length;
  $("nbPlanning").textContent = nb ? nb + " jour" + (nb > 1 ? "s" : "") + " planifié" + (nb > 1 ? "s" : "") + " sur 14" : "";
  let html = "";
  for (let i = 0; i < 14; i++){
    const d = new Date(t.getFullYear(), t.getMonth(), t.getDate() + i);
    const cle = cleDate(d);
    const pid = plan[cle] || "";
    const p = pid ? trouverPatisserie(pid) : null;
    html +=
      '<div class="fav-item">' +
        '<div class="fav-corps"><b>' + d.toLocaleDateString("fr-FR", { weekday: "long", day: "numeric", month: "long" }) + "</b>" +
          (i === 0 ? ' <span class="pastille">aujourd\'hui</span>' : "") +
          (p
            ? '<span class="fav-date">' + esc(p.nom) + " · prépa " + p.prep + " min · cuisson " + p.cuisson + " min</span>"
            : '<span class="fav-date">rien de prévu</span>') +
        "</div>" +
        '<select class="selPers selPlanning" data-date="' + cle + '">' +
          '<option value="">— rien —</option>' +
          PATISSERIES.map(x => '<option value="' + esc(x.pid) + '"' + (x.pid === pid ? " selected" : "") + ">" + esc(x.nom) + "</option>").join("") +
        "</select>" +
      "</div>";
  }
  el.innerHTML = html;
  el.querySelectorAll(".selPlanning").forEach(s => s.addEventListener("change", (ev) => {
    const pl = lirePlanning();
    if (ev.target.value) pl[ev.target.dataset.date] = ev.target.value;
    else delete pl[ev.target.dataset.date];
    sauverPlanning(pl);
    rendrePlanning();
  }));
}
function planningVersToDo(){
  const pl = lirePlanning();
  const pids = Object.keys(pl).map(k => pl[k]).filter(Boolean);
  if (!pids.length){ alert("Ton planning est vide — choisis d'abord des pâtisseries pour tes journées."); return; }
  const actuelle = lireTodoRecettes();
  if (actuelle.size && !confirm("Remplacer les pâtisseries cochées dans le ToDo par celles de ton planning ?")) return;
  sauverTodoRecettes(new Set(pids));
  vue = "todo";
  rendreTout();
  window.scrollTo({ top: 0 });
}

/* ---------- onglets affichés / masqués ---------- */
const VUES_NOMS = {
  "jour":"Mes Défis", "planning":"📅 Mon Planning", "favoris":"Favoris",
  "selections":"⭐ Mes sélections", "livre":"📖 Livre de pâtisseries",
  "recherchePat":"🔎 Trouver une pâtisserie", "todo":"ToDo"
};
function lireOngletsCaches(){ try { return new Set(JSON.parse(localStorage.getItem("onglets-v1") || "[]")); } catch(e){ return new Set(); } }
function sauverOngletsCaches(s){ localStorage.setItem("onglets-v1", JSON.stringify(Array.from(s))); }
function appliquerOnglets(){
  const caches = lireOngletsCaches();
  const boutons = Array.from(document.querySelectorAll(".onglet[data-vue]"));
  boutons.forEach(b => b.classList.toggle("cache", caches.has(b.dataset.vue)));
  const visibles = boutons.filter(b => !caches.has(b.dataset.vue)).map(b => b.dataset.vue);
  if (visibles.length && caches.has(vue)) vue = visibles[0];
}
function ouvrirGestionOnglets(){
  const caches = lireOngletsCaches();
  ouvrirModale(
    '<button class="fermer" data-fermer title="Fermer">✕</button>' +
    "<h2>Mes onglets</h2>" +
    '<div class="sous-titre">Coche les onglets que tu veux garder dans le menu — décoche ceux que tu veux masquer.</div>' +
    '<div style="margin-top:10px">' +
    Object.keys(VUES_NOMS).filter(c => document.querySelector('.onglet[data-vue="' + c + '"]')).map(c =>
      '<label class="article"><input type="checkbox" data-vue-onglet="' + c + '"' + (caches.has(c) ? "" : " checked") + "><span><b>" + esc(VUES_NOMS[c]) + "</b></span></label>"
    ).join("") +
    "</div>"
  );
  $("modaleContenu").querySelectorAll("[data-fermer]").forEach(b => b.addEventListener("click", fermerModale));
  $("modaleContenu").querySelectorAll("[data-vue-onglet]").forEach(c => c.addEventListener("change", () => {
    const s = lireOngletsCaches();
    const cle = c.dataset.vueOnglet;
    if (c.checked) s.delete(cle); else s.add(cle);
    if (s.size >= Object.keys(VUES_NOMS).length){
      s.delete(cle);
      c.checked = true;
      alert("Il faut garder au moins un onglet visible.");
      return;
    }
    sauverOngletsCaches(s);
    appliquerOnglets();
    rendreTout();
  }));
}

/* ---------- navigation ---------- */
document.querySelectorAll(".onglet[data-vue]").forEach(b => b.addEventListener("click", () => { vue = b.dataset.vue; rendreTout(); }));
$("btnOnglets").addEventListener("click", ouvrirGestionOnglets);
$("planningCourses").addEventListener("click", planningVersToDo);
$("planningVider").addEventListener("click", () => {
  if (!Object.keys(lirePlanning()).length) return;
  if (!confirm("Vider tout le planning ?")) return;
  sauverPlanning({});
  rendreTout();
});
$("avant").addEventListener("click", () => { $("bandeJours").scrollBy({ left: -170, behavior: "smooth" }); });
$("apres").addEventListener("click", () => { $("bandeJours").scrollBy({ left: 170, behavior: "smooth" }); });
$("filtreIngP").addEventListener("input", (ev) => { filtreDispoP = ev.target.value; rendreDispo(PATISSERIES, "P"); });
$("dispoToutP").addEventListener("click", () => {
  construireDispo(PATISSERIES).forEach(i => dispo.add(i.id));
  sauverDispo(); rendreDispo(PATISSERIES, "P"); rendreResultats(PATISSERIES, "P");
});
$("dispoRienP").addEventListener("click", () => {
  dispo.clear(); sauverDispo(); rendreDispo(PATISSERIES, "P"); rendreResultats(PATISSERIES, "P");
});
$("stricteP").addEventListener("change", () => rendreResultats(PATISSERIES, "P"));
$("btnExport").addEventListener("click", exporterDonnees);
$("fileImport").addEventListener("change", (ev) => {
  if (ev.target.files && ev.target.files[0]) importerDonnees(ev.target.files[0]);
  ev.target.value = "";
});
$("modale").addEventListener("click", (ev) => { if (ev.target === $("modale")) fermerModale(); });
const btnAjout = $("btnAjoutRecette");
if (btnAjout) btnAjout.addEventListener("click", () => ouvrirFormRecette(null));
const btnCreerSel = $("btnCreerSelection");
if (btnCreerSel) btnCreerSel.addEventListener("click", () => {
  const nom = $("nomSelection").value.trim();
  if (!nom){ alert("Donne un nom à ta sélection."); return; }
  creerSelection(nom);
  $("nomSelection").value = "";
  rendreTout();
});
document.addEventListener("keydown", (ev) => { if (ev.key === "Escape") fermerModale(); });

/* init onglet ToDo */
$("persTodo").innerHTML = htmlSelectPers();
$("persTodo").querySelectorAll(".selPers").forEach(s => s.addEventListener("change", () => {
  pers = parseInt(s.value, 10) || 4;
  localStorage.setItem("pers-v1", String(pers));
  rendreToDo();
}));
$("todoTout").addEventListener("click", () => { const s = lireTodoRecettes(); PATISSERIES.forEach(p => s.add(p.pid)); sauverTodoRecettes(s); rendreToDo(); });
$("todoRien").addEventListener("click", () => { sauverTodoRecettes(new Set()); rendreToDo(); });
$("todoCocherTout").addEventListener("click", () => {
  const c = lireTodoCoche();
  document.querySelectorAll("#coursesTodo input[data-ing]").forEach(i => { c[i.dataset.ing] = true; i.checked = true; i.closest(".article").classList.add("coche"); });
  sauverTodoCoche(c); majProgTodo();
});
$("todoDecocherTout").addEventListener("click", () => {
  const c = lireTodoCoche();
  document.querySelectorAll("#coursesTodo input[data-ing]").forEach(i => { c[i.dataset.ing] = false; i.checked = false; i.closest(".article").classList.remove("coche"); });
  sauverTodoCoche(c); majProgTodo();
});
$("todoImprimer").addEventListener("click", () => window.print());
$("todoExport").addEventListener("click", exporterTodo);

function rendreTout(){
  $("dateDuJour").textContent = "Aujourd'hui, " + formatDate(new Date()) + (feteSelection ? " — mon défi : " + feteSelection.nom : "");
  document.querySelectorAll(".onglet").forEach(b => b.classList.toggle("actif", b.dataset.vue === vue));
  $("vue-jour").classList.toggle("cache", vue !== "jour");
  $("vue-planning").classList.toggle("cache", vue !== "planning");
  $("vue-favoris").classList.toggle("cache", vue !== "favoris");
  $("vue-selections").classList.toggle("cache", vue !== "selections");
  $("vue-todo").classList.toggle("cache", vue !== "todo");
  $("vue-livre").classList.toggle("cache", vue !== "livre");
  $("vue-recherchePat").classList.toggle("cache", vue !== "recherchePat");
  if (vue === "jour"){ rendreBande(); rendreRecetteJour(); rendreCourses(); }
  if (vue === "planning") rendrePlanning();
  if (vue === "favoris") rendreFavoris();
  if (vue === "selections") rendreSelections();
  if (vue === "livre") rendreLivre();
  if (vue === "recherchePat"){ rendreDispo(PATISSERIES, "P"); rendreResultats(PATISSERIES, "P"); }
  if (vue === "todo") rendreToDo();
}

appliquerOnglets();
majCompteur();
rendreTout();

