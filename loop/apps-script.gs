// À coller dans le Google Sheet : Extensions > Apps Script.
// Propriété du script : SECRET. Déployer > Application Web (exécuter en tant que moi, accès : tout le monde).
var ONGLET = 'Pipeline';
var CLES = ['siren','entreprise','activite','commune','effectif','site','etatSite','score','statut','essais','note','remarques','apercu','decision','commentaire','contact','objet','brouillon','maj'];
var RESERVEES = ['decision','commentaire']; // saisies par toi, jamais écrasées par la boucle

function doPost(e) {
  var verrou = LockService.getScriptLock();
  try {
    var q = JSON.parse(e.postData.contents);
    var secret = PropertiesService.getScriptProperties().getProperty('SECRET');
    if (!secret || q.secret !== secret) return reponse({ ok: false, erreur: 'secret invalide' });
    verrou.waitLock(30000);
    var ss = SpreadsheetApp.getActiveSpreadsheet();
    var f = ss.getSheetByName(ONGLET);
    if (q.action === 'log') {
      ss.getSheetByName('Journal').appendRow(q.entree.map(propre));
      return reponse({ ok: true });
    }
    var v = f.getDataRange().getValues();
    if (q.action === 'list') {
      return reponse({ ok: true, lignes: v.slice(1).filter(function (l) { return l[0] !== ''; }).map(function (l) {
        var o = {}; CLES.forEach(function (k, i) { o[k] = l[i]; }); return o;
      }) });
    }
    var siren = String(q.action === 'reset' ? q.siren : q.ligne.siren);
    var n = 0;
    for (var i = 1; i < v.length; i++) if (String(v[i][0]) === siren) { n = i + 1; break; }
    if (q.action === 'reset') {
      if (n) f.getRange(n, CLES.indexOf('decision') + 1, 1, 2).clearContent();
      return reponse({ ok: true });
    }
    if (!n) n = f.getLastRow() + 1;
    CLES.forEach(function (k, i) {
      if (RESERVEES.indexOf(k) < 0 && q.ligne[k] !== undefined) f.getRange(n, i + 1).setValue(propre(q.ligne[k]));
    });
    return reponse({ ok: true });
  } catch (err) {
    return reponse({ ok: false, erreur: String(err) });
  } finally {
    verrou.releaseLock();
  }
}

// Un texte venu du web ne doit jamais devenir une formule.
function propre(x) { return typeof x === 'string' && /^[=+\-@]/.test(x) ? "'" + x : x; }
function reponse(o) { return ContentService.createTextOutput(JSON.stringify(o)).setMimeType(ContentService.MimeType.JSON); }
