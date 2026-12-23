/* Italiano dialogue pedagogy: local-only contrast banks from the shipped curriculum.
 * No storage, grading rules, requests or learner records. */
(function(root,factory){var api=factory();if(typeof module==="object"&&module.exports)module.exports=api;if(root)root.gItalianoDialoguePedagogy=api;})(typeof window!=="undefined"?window:null,function(){
"use strict";
function clean(t){return String(t||"").normalize("NFC").toLocaleLowerCase("it").replace(/[’‘ʼ]/g,"'").replace(/[.,!?;:«»„“”"…]/g," ").replace(/\s*'\s*/g,"'").replace(/\s+/g," ").trim();}
function tokens(t){return String(t||"").replace(/[.,!?;:«»„“”"…]/g," ").split(/\s+/).filter(Boolean);}
function tokenKeys(t){return tokens(t).map(clean);}
function rootToken(w){return clean(w).replace(/^(?:l|d|all|dall|dell|nell|sull)'/,"");}
function key(row){return row.it+"|"+row.ru;}
function validRow(r){return r&&typeof r.it==="string"&&r.it.trim()&&typeof r.ru==="string"&&r.ru.trim();}
function rowFromPair(p){return {it:p[0],ru:p[1]};}
function uniqRows(rows){var seen=new Set();return rows.filter(function(r){if(!validRow(r)||seen.has(key(r)))return false;seen.add(key(r));return true;}).map(function(r){return {it:r.it,ru:r.ru};});}
function pairEq(a,b){return clean(a)===clean(b);}
function idKey(o,i){return String(o.id)+"/"+String(o.slot)+"/"+i;}

/* Lexical families are explicit contrasts, not a random dictionary or morphological guess.
 * Avoid near-synonyms of the same requested intent and optional politeness/connective words. */
var groups=[
"io tu lui lei noi voi loro",
"mio mia miei mie tuo tua tuoi tue suo sua suoi sue nostro nostra nostri nostre vostro vostra vostri vostre",
"sì no",
"zero uno una due tre quattro cinque sei sette otto nove dieci undici dodici tredici quattordici quindici sedici diciassette diciotto diciannove venti ventun ventuno ventidue ventitré ventitre ventiquattro venticinque ventisei ventisette ventotto ventinove trenta trentuno trentadue trentatré trentatre trentaquattro trentacinque trentasei trentasette trentotto trentanove quaranta quarantuno quarantadue quarantatré quarantatre quarantaquattro quarantacinque quarantasei quarantasette quarantotto quarantanove cinquanta cinquantuno cinquantadue cinquantatré cinquantatre cinquantaquattro cinquantacinque cinquantasei cinquantasette cinquantotto cinquantanove sessanta sessantuno sessantadue sessantatré sessantatre sessantaquattro sessantacinque sessantasei sessantasette sessantotto sessantanove settanta settantuno settantadue settantatré settantatre settantaquattro settantacinque settantasei settantasette settantotto settantanove ottanta ottantuno ottantadue ottantatré ottantatre ottantaquattro ottantacinque ottantasei ottantasette ottantotto ottantanove novanta novantuno novantadue novantatré novantatre novantaquattro novantacinque novantasei novantasette novantotto novantanove cento mille",
"lunedì martedì mercoledì giovedì venerdì sabato domenica",
"gennaio febbraio marzo aprile maggio giugno luglio agosto settembre ottobre novembre dicembre",
"primavera estate autunno inverno",
"ieri oggi domani",
"mattina pomeriggio sera notte",
"rosso rossa rossi rosse verde verdi blu bianco bianca bianchi bianche nero nera neri nere giallo gialla gialli gialle marrone marroni viola arancione grigio grigia grigi grigie rosa",
"grande grandi piccolo piccola piccoli piccole",
"alto alta alti alte basso bassa bassi basse",
"lungo lunga lunghi lunghe corto corta corti corte",
"nuovo nuova nuovi nuove vecchio vecchia vecchi vecchie",
"caldo calda caldi calde freddo fredda freddi fredde",
"facile facili difficile difficili",
"aperto aperta aperti aperte chiuso chiusa chiusi chiuse",
"libero libera liberi libere occupato occupata occupati occupate",
"pieno piena pieni piene vuoto vuota vuoti vuote",
"vicino vicina vicini vicine lontano lontana lontani lontane",
"prima dopo", "sopra sotto", "davanti dietro", "destra sinistra", "dentro fuori", "con senza",
"partenza arrivo", "andata ritorno",
"casa ufficio scuola biblioteca stazione aeroporto ospedale banca farmacia mercato cinema teatro museo palestra piscina parco",
"treno autobus tram aereo metropolitana bicicletta macchina",
"parma bologna roma milano torino napoli firenze venezia genova pisa verona",
"biglietto abbonamento tessera passaporto carta chiave",
"binario orario prezzo", "ora binario",
"caffè tè acqua latte succo vino birra",
"pizza pesce gelato pasta pane riso carne formaggio insalata zuppa pollo gnocchi spaghetti panino",
"casa cena", "palla pala", "sete sette", "papa papà", "chiesa scelta schiena", "aglio ragno", "ghepardo ragno",
"famiglia mamma nonno", "coppetta cono", "limone cioccolato fragola", "naturale frizzante", "mezzo intero", "inizio fine", "primo prima secondo seconda terzo terza",
"buongiorno buonasera buonanotte", "scusa scusi", "qui lì", "qui là", "adesso domani", "poco molto",
"vetro muro", "schiena spalla", "ponte strada", "gita pranzo", "uscita ingresso", "casa stanza",
"mela pera banana arancia limone fragola pomodoro patata",
"libro quaderno penna matita dizionario giornale rivista",
"tavolo sedia divano letto armadio finestra porta",
"borsa zaino valigia",
"giacca camicia maglietta gonna pantaloni cappotto scarpe stivali",
"cane gatto uccello",
"padre madre mamma papà fratello sorella nonno nonna zio zia figlio figlia",
"marco anna luca nina giulia sara paolo",
"studente insegnante medico infermiere cameriere farmacista architetto",
"sole pioggia neve vento nebbia",
"italiano russo inglese francese tedesco spagnolo",
"quanto quanti quante dove quando come perché chi",
"sono sei è siamo siete",
"ho hai ha abbiamo avete hanno",
"faccio fai fa facciamo fate fanno",
"vado vai va andiamo andate vanno",
"studio studi studia studiamo studiate studiano",
"lavoro lavori lavora lavoriamo lavorate lavorano",
"parlo parli parla parliamo parlate parlano",
"mangio mangi mangia mangiamo mangiate mangiano",
"bevo bevi beve beviamo bevete bevono",
"apro apri apre apriamo aprite aprono chiudo chiudi chiude chiudiamo chiudete chiudono",
"arrivo arrivi arriva arriviamo arrivate arrivano parto parti parte partiamo partite partono",
"entro entri entra entriamo entrate entrano esco esci esce usciamo uscite escono",
"salgo sali sale saliamo salite salgono scendo scendi scende scendiamo scendete scendono",
"leggo leggi legge leggiamo leggete leggono scrivo scrivi scrive scriviamo scrivete scrivono",
"compro compri compra compriamo comprate comprano vendo vendi vende vendiamo vendete vendono",
"voglio vuoi vuole vogliamo volete vogliono",
"posso puoi può possiamo potete possono",
"devo devi deve dobbiamo dovete devono",
"so sai sa sappiamo sapete sanno",
"dico dici dice diciamo dite dicono",
"vengo vieni viene veniamo venite vengono",
"ascolto ascolti ascolta ascoltiamo ascoltate ascoltano",
"guardo guardi guarda guardiamo guardate guardano",
"telefono telefoni telefona telefoniamo telefonate telefonano",
"lavorato studiato mangiato bevuto letto scritto",
"andato andata andati andate tornato tornata tornati tornate",
"mangiare bere", "leggere scrivere", "comprare vendere", "aprire chiudere", "entrare uscire", "salire scendere", "partire arrivare",
"accendere spegnere", "acceso spenta spento", "accetto rifiuto", "piace piacciono",
"cucino cucini cucina cuciniamo cucinate cucinano", "aspetto aspetti aspetta aspettiamo aspettate aspettano", "ballo balli balla balliamo ballate ballano", "cerco cerchi cerca cerchiamo cercate cercano", "prendo prendi prende prendiamo prendete prendono",
"me te", "mi ti ci vi"
].map(function(s){return s.split(" ");});
var familyBy=new Map();groups.forEach(function(g,i){g.forEach(function(w){var a=familyBy.get(w)||[];a.push(i);familyBy.set(w,a);});});
var proper=new Set("parma bologna roma milano torino napoli firenze venezia genova pisa verona lucca marco anna luca nina giulia sara paolo laura lia maria italia francia germania russia spagna uffizi".split(" "));
function displayWord(w){var s=String(w).normalize("NFC"),k=clean(s);if(proper.has(k)||(k==="rosa"&&s==="Rosa")||s==="M"||s==="S")return s.charAt(0).toLocaleUpperCase("it")+s.slice(1).toLocaleLowerCase("it");return s.toLocaleLowerCase("it");}
function displayPhrase(t){return tokens(t).map(displayWord).join(" ");}

/* Reviewed exact contrast examples. A changed canonical answer disables the override. */
var authored={
 "7/5/2":{answer:"Cioccolato, grazie.",d:["cono","coppetta"]},
 "9201/5/2":{answer:"Solo per me, grazie.",d:["tutti","due"]},

 "2/4/0":{answer:"Prego.",d:["scusa","no"]},
 "9102/0/0":{answer:"Grazie!",d:["scusa","prego"]},
 "9102/1/0":{answer:"Prego!",d:["scusa","no"]},
 "9103/2/0":{answer:"Ciao!",d:["buonanotte"]},
 "9103/4/0":{answer:"Arrivederci!",d:["buongiorno","buonasera"]},

 "3/3/2":{answer:"Un po’.",d:["piano"]},
 "3/4/2":{answer:"Milano e Roma.",d:["Giulia"]},
 "5/1/1":{answer:"Mezz’ora.",d:["l’una","pranzo"]},
 "5/3/2":{answer:"A nome di Anna.",d:["posto"]},
 "5/4/0":{answer:"A settembre.",d:["sabato","domenica"]},
 "7/2/1":{answer:"Da mezzo litro.",d:["un"]},
 "9003/1/0":{answer:"Un orologio.",d:["una","uno","zaino"]},
 "9003/2/0":{answer:"Un ponte.",d:["una","uno","orologio"]},
 "9003/4/0":{answer:"Un’idea.",d:["orologio","zaino"]},
 "9005/3/0":{answer:"Laura cucina.",d:["ballano","ascolto"]},
 "9101/5/1":{answer:"Non tutte.",d:["loro","io"]},
 "9102/3/2":{answer:"Un caffè, per favore.",d:["piatto"]},
 "9102/5/0":{answer:"Scusa!",d:["grazie","prego"]},
 "9103/5/0":{answer:"A presto!",d:["buongiorno","buonasera"]},
 "9201/3/0":{answer:"Per un amico.",d:["libro","penna"]},
 "9201/3/1":{answer:"Si chiama Marco.",d:["amico"]},
 "9204/4/2":{answer:"Un biglietto, per favore.",d:["due","tre"]},

 "1/0/0":{answer:"Cena.",d:["casa","gelato"]},
 "1/1/1":{answer:"In coppetta, per favore.",d:["cono"]},
 "1/1/2":{answer:"Limone, grazie.",d:["cioccolato"]},
 "1/4/0":{answer:"Famiglia.",d:["mamma","nonno"]},
 "1/5/0":{answer:"Gnocchi.",d:["spaghetti","pesce"]},
 "1/5/2":{answer:"Spaghetti.",d:["gnocchi","pizza"]},
 "2/0/2":{answer:"Qui, grazie.",d:["via","lì"]},
 "9001/0/0":{answer:"Palla.",d:["pala"]},
 "9001/2/0":{answer:"Sete.",d:["sette"]},
 "9001/4/0":{answer:"Pala.",d:["palla"]},
 "9001/5/0":{answer:"Papa.",d:["papà"]},
 "9002/0/0":{answer:"Chiesa.",d:["scelta","schiena"]},
 "9002/1/0":{answer:"Aglio.",d:["ragno","scelta"]},
 "9002/2/0":{answer:"Ghepardo.",d:["ragno"]},
 "9002/3/0":{answer:"Ragno.",d:["ghepardo","aglio"]},
 "9002/4/0":{answer:"Scelta.",d:["chiesa","schiena"]},
 "9002/5/0":{answer:"Schiena.",d:["scelta","chiesa"]},
 "9501/2/0":{answer:"Un biglietto per Bologna, andata e ritorno.",d:["solo","Parma"]},

 "9203/0/2":{answer:"Di italiano, grazie.",d:["russo"]},
 "9501/0/0":{answer:"Solo andata, grazie.",d:["ritorno","binario"],exclusive:true},
 "9501/0/1":{answer:"Sì, a che ora parte il treno?",d:["binario","ritorno","no"],exclusive:true},
 "9501/0/2":{answer:"Da quale binario parte il treno per Parma?",d:["ora","ritorno"],exclusive:true},
 "9501/4/0":{answer:"Sì. Da quale binario parte il treno per Parma?",d:["ora","ritorno"],exclusive:true}
};
/* Second manual pass: zero-fill for visible stages and non-binary early
 * items that had only one contrast. These are not generated from arbitrary
 * example tokens; names and explicit marked alternatives are source-gated. */
var reviewedSupplement={
 "2/5/0":{answer:"Ciao, a domani!",d:["buongiorno","scusa"]},
 "9/0/1":{answer:"Ripariamo le biciclette.",d:["apriamo","fate"]},
 "13/4/1":{answer:"Posso fare un cambio?",d:["pagamento","scontrino"]},
 "16/5/1":{answer:"Davanti all’ingresso principale.",d:["fermata","dopo"]},
 "9004/5/2":{answer:"Sul tavolo vicino alla porta.",d:["cartella"]},
 "9201/3/1":{answer:"Si chiama Marco.",d:["Anna"]},
 "9205/5/1":{answer:"Il monumento in piazza.",d:["gruppo","telefoni"]},
 "9206/1/0":{answer:"Non capisco.",d:["capisci","leggo"]},
 "9206/2/0":{answer:"Mario dorme già.",d:["dormo","sveglio","dormi"]},
 "9206/4/0":{answer:"Capiamo il cartello.",d:["capite","capisco"]},
 "9206/4/1":{answer:"Indica l’uscita.",d:["cartello","strada"]},
 "9210/4/2":{answer:"L’uscita per il centro.",d:["stazione","fermata"]},
 "9211/1/0":{answer:"Non parlare, per favore.",d:["parla","leggi"]},
 "9211/5/0":{answer:"Non toccare la presa.",d:["porta","cartello"]},
 "9211/5/2":{answer:"Lasciala stare, per favore.",d:["toccare","usa"]},
 "9213/0/0":{answer:"C’è un bar qui vicino?",d:["stazione","piazza"]},
 "9213/3/1":{answer:"Quello vicino alla metro.",d:["bar"]},
 "9213/5/1":{answer:"Dov’è la macchina?",d:["biglietteria","cassa"]},
 "9301/1/1":{answer:"Si chiama Anna.",d:["Marco"]},
 "9304/0/2":{answer:"Manca un’ora.",d:["due","mezzogiorno"]},
 "2/2/1":{answer:"Sì, per il concerto.",d:["biglietto"]},
 "2/2/2":{answer:"Sì, ecco il biglietto.",d:["concerto"]},
 "2/3/0":{answer:"Scusi.",d:["grazie"]},
 "3/3/1":{answer:"Mi chiamo Nina.",d:["Marco","Anna"]},
 "4/0/0":{answer:"Ho vent'anni.",d:["due"]},
 "5/3/2":{answer:"A nome di Anna.",d:["Marco"]},
 "5/4/1":{answer:"Alla fine di settembre.",d:["sabato"]},
 "5/5/2":{answer:"No, solo mezz’ora.",d:["un’ora"]},
 "6/5/0":{answer:"Prendo un libro.",d:["biglietto","due"]},
 "6/5/2":{answer:"Sì, con un biglietto.",d:["regalo"]},
 "7/2/1":{answer:"Da mezzo litro.",d:["due"]},
 "9002/2/0":{answer:"Ghepardo.",d:["gatto"]},
 "9002/2/1":{answer:"Sì, lo vedo.",d:["vedete"]},
 "9005/0/0":{answer:"Non ascolto la radio.",d:["musica"]},
 "9005/0/1":{answer:"Ascolto musica italiana.",d:["radio"]},
 "9005/1/0":{answer:"Sì, camminiamo tutti i giorni.",d:["camminate"]},
 "9005/1/1":{answer:"Camminiamo al parco.",d:["camminate"]},
 "9005/2/0":{answer:"Cerco l’uscita.",d:["mappa"]},
 "9005/4/0":{answer:"Non aspettiamo qui.",d:["aspetto"]},
 "9005/5/0":{answer:"Ballano.",d:["guardano"]},
 "9006/0/2":{answer:"No, solo quella vicino alla porta.",d:["tutte"]},
 "9006/5/1":{answer:"Sì, ma dov’è l’uscita?",d:["mappa"]},
 "9007/2/2":{answer:"Sì, vorrei dell’acqua.",d:["panino"]},
 "9007/5/1":{answer:"No, fuori fa più caldo.",d:["freddo"]},
 "9101/1/2":{answer:"Con te.",d:["noi"]},
 "9102/1/1":{answer:"Al due.",d:[],block:["mille"],exclusive:true},
 "9103/2/0":{answer:"Ciao!",d:["arrivederci"]},
 "9104/3/1":{answer:"Seconda fila.",d:["due"]},
 "9105/1/2":{answer:"Sì, al secondo piano.",d:["diciotto"]},
 "9201/1/2":{answer:"Per Marco, grazie.",d:["Anna"]},
 "9201/2/1":{answer:"Per me e un amico.",d:["famiglia"]},
 "9501/2/0":{answer:"Un biglietto per Bologna, andata e ritorno.",d:["Parma"]},
 "9501/3/1":{answer:"No, va a Parma.",d:["Bologna"]},
 "9501/4/1":{answer:"Sì, ecco il biglietto.",d:["binario"]},
 "9501/4/2":{answer:"No, non lo vedo.",d:["vede"]},
 "18/1/0":{answer:"Vorrei visitare Firenze.",d:["Roma","Milano"]},
 "18/1/1":{answer:"Vorrei vedere gli Uffizi.",d:["biglietti","città"]},
 "21/2/2":{answer:"A mezzogiorno, dopo la riunione.",d:["prima","mezzanotte"]},
 "23/0/0":{answer:"Può ripetere più lentamente, per favore?",d:["tardi"]},
 "23/2/1":{answer:"Può ripetere il cognome, per favore?",d:["nome","appuntamento"]},
 "23/4/0":{answer:"Può scriverlo, per favore?",d:["ripetere","leggere"]},
 "9305/4/1":{answer:"Lo darò all’allenatore.",d:["Marco","cliente"]},
 "9305/5/2":{answer:"Gli scriverò un messaggio.",d:["telefonerò","chiamerò"]},
 "9306/0/0":{answer:"Sto facendo colazione.",d:["sta","stai","leggendo"]},
 "9306/0/1":{answer:"Sta leggendo.",d:["sto","stai","lavorando"]},
 "9306/1/0":{answer:"Stanno leggendo.",d:["stiamo","sta","lavorando"]},
 "9306/1/1":{answer:"Stiamo lavorando.",d:["stanno","leggendo","stai"]},
 "9306/2/0":{answer:"Stanno giocando a calcio.",d:["sta","aspettando","segnando"]},
 "9306/2/2":{answer:"Lo sta segnando l’allenatore.",d:["Luca","stanno","giocando"]},
 "9306/4/0":{answer:"Sto lavando il pavimento.",d:["stai","leggendo","porta"]},
 "9309/2/2":{answer:"Prenda quella più corta.",d:["lungo","tranquilla"]},
 "9401/0/1":{answer:"Guardalo, per favore.",d:["ascoltami","mettila"]},
 "9401/1/0":{answer:"Dimmi l'indirizzo, per favore.",d:["guardalo","mandamela"]},
 "9401/1/1":{answer:"Dimmi com’è, per favore.",d:["mandamela","guardalo"]},
 "9401/1/2":{answer:"Mandamela, per favore.",d:["dimmi","guardalo","mando"]},
 "9401/3/0":{answer:"Mostrami il numero, per favore.",d:["leggimelo","mandamela","telefono"]},
 "9401/4/0":{answer:"Passami il pallone!",d:["guardalo","ascoltami"]},
 "9401/5/0":{answer:"Prendilo, per favore.",d:["mettilo","guardalo"]},
 "9407/4/2":{answer:"Anna, che guida il riscaldamento.",d:["Marco"]},
 "9408/1/0":{answer:"Conosco il cantante sorridente.",d:["interessante","studente"]},
 "9408/5/0":{answer:"C’è un passante.",d:["farmacista"]},
 "9410/3/0":{answer:"Corri più lentamente in curva, per favore.",d:["velocemente","rettilineo"]},
 "9410/5/0":{answer:"Chiamiamo più spesso.",d:["lentamente","peggio","aspettiamo"]},
 "9411/0/1":{answer:"Abitavo a Roma.",d:["abitavi","Milano","Bologna"]},
 "9411/2/0":{answer:"Giocavo spesso a calcio.",d:["giocavamo","studiavo"]},
 "9412/1/2":{answer:"Dell’olio sì, del sale no, grazie.",d:["acqua","caffè"]},
 "9412/2/0":{answer:"Vorrei dei pomodori.",d:["carote","pasta"]},
 "9412/4/0":{answer:"Vorrei dei fiori, per favore.",d:["del","delle"]},
 "9413/5/2":{answer:"Ne discutiamo i costi.",d:["progetto","parte","riunione"]},
 "9416/3/2":{answer:"In sala si tiene il telefono in silenzioso.",d:["corridoio","cortile","telefonare"]},
 "9418/0/0":{answer:"La scrittrice nacque in Italia.",d:["andò","scrisse"]},
 "9418/2/1":{answer:"Scrisse al restauratore.",d:["architetto","cantiere"]},
 "9418/3/0":{answer:"La bambina andò al mare.",d:["casa","nacque"]},
 "9418/4/1":{answer:"Nacque a Torino.",d:["Roma","scrisse"]},
 "9418/5/0":{answer:"Nacque nel millenovecento.",d:["1920","andò","scrisse"]},
 "9418/5/1":{answer:"Andò a Roma.",d:["nacque","scrisse"]},
 "9419/2/2":{answer:"Potrei vedere la scatola?",d:["comprare"]},
 "9419/3/2":{answer:"Potrebbe restituirmi subito l’originale?",d:["copia","farmi"]},
 "9419/5/1":{answer:"Vorrei prenotarla per un’ora.",d:["due","spostare"]},
 "9419/5/2":{answer:"Potrebbe avvisare tutti i partecipanti?",d:["solo","prenotarla","spostare"]},
 "9421/1/2":{answer:"Certo, passamela appena si aprono le porte.",d:["prima","no"]},
 "9424/2/2":{answer:"Girati verso il gruppo e ripeti lentamente.",d:["silenzio","velocemente"]}
};
/* All stage-1 answers of seven or more words in f2635371. Short answers are
 * already authored accepted variants; chunks retain the exact canonical words. */
var scaffolds={
 "6/2/1":{answer:"È la donna con la borsa verde.",chunks:["È","la donna","con la borsa","verde"]},
 "7/1/0":{answer:"Vorrei una mela e un bicchiere d'acqua.",chunks:["Vorrei","una mela","e","un bicchiere d'acqua"]},
 "8/2/0":{answer:"Il divano verde è vicino alla finestra.",short:"Vicino alla finestra."},
 "8/3/0":{answer:"Gli stivali neri sono sotto la sedia.",short:"Sotto la sedia."},
 "8/4/0":{answer:"La cucina è dietro la porta blu.",short:"Dietro la porta blu."},
 "9202/1/2":{answer:"Una in russo e una in italiano.",chunks:["Una","in russo","e una","in italiano"]},
 "9204/3/1":{answer:"No, ho io la chiave del garage.",chunks:["No","ho io","la chiave","del garage"]},
 "9204/5/0":{answer:"I vicini hanno un gatto e un cane.",short:"Hanno un gatto e un cane."},
 "9501/0/1":{answer:"Sì, a che ora parte il treno?",chunks:["Sì","a che ora","parte","il treno"]},
 "9501/0/2":{answer:"Da quale binario parte il treno per Parma?",chunks:["Da quale binario","parte","il treno","per Parma"]},
 "9501/2/0":{answer:"Un biglietto per Bologna, andata e ritorno.",chunks:["Un biglietto","per Bologna","andata e ritorno"]},
 "9501/4/0":{answer:"Sì. Da quale binario parte il treno per Parma?",chunks:["Sì","Da quale binario","parte","il treno","per Parma"]}
};
function exactScaffold(o,i,q,accepted){
 var spec=scaffolds[idKey(o,i)];
 if(Number(o.stage)!==1||!spec||!pairEq(q.answer,spec.answer))return null;
 if(spec.short&&accepted.some(function(a){return pairEq(a,spec.short);})&&tokens(spec.short).length<tokens(q.answer).length)return {kind:"short",answer:spec.short};
 if(spec.chunks&&pairEq(spec.chunks.join(" "),q.answer)&&spec.chunks.length<tokens(q.answer).length&&spec.chunks.every(function(c){return tokens(c).length<=3;}))return {kind:"chunks",answer:q.answer,chunks:spec.chunks.slice()};
 return null;
}
function poolFor(o){
 var g=o.glossary||{},scene=uniqRows((g.fresh||[]).concat(g.review||[]));
 var syllabus=Array.isArray(o.syllabus)?o.syllabus:[],at=syllabus.findIndex(function(l){return Number(l.id)===Number(o.id);});
 // Keep the curriculum fixed even if the personal D lesson was edited.
 var curr=at>=0?(syllabus[at].words||[]).map(rowFromPair):[];
 var earlier=at>=0?syllabus.slice(0,at+1).reverse().flatMap(function(l){return (l.words||[]).map(rowFromPair);}):[];
 var list=[],seen=new Set(),byToken=new Map();
 function add(rows,rank){uniqRows(rows).forEach(function(r){if(seen.has(key(r)))return;seen.add(key(r));list.push(r);tokens(r.it).forEach(function(w){var k=clean(w);if(!k||k.includes(" "))return;var old=byToken.get(k),exact=tokenKeys(r.it).length===1;if(!old||rank<old.rank||rank===old.rank&&exact&&!old.exact)byToken.set(k,{w:w,row:r,rank:rank,exact:exact});});});}
 add(scene,0);add(curr,1);add(earlier,2);
 // Exact bilingual lesson examples are a narrow, manual-only fallback:
 // e.g. Anna/Marco and Parma/Bologna in earlier authored lesson lines.
 // Never feed these example tokens into the generic contrast generator.
 var byExampleToken=new Map();
 if(at>=0)syllabus.slice(0,at+1).reverse().forEach(function(l){
   uniqRows((l.sents||[]).map(rowFromPair)).forEach(function(r){
     tokens(r.it).forEach(function(w){var k=clean(w);if(!byExampleToken.has(k))byExampleToken.set(k,{w:w,row:r,rank:3,exact:false});});
   });
 });
 return {byToken:byToken,byExampleToken:byExampleToken,sceneKeys:new Set(scene.map(key)),rows:list};
}
function actualVariants(o,i,q){
 var out=[q.answer].concat(q.variants||[]).filter(function(a){return typeof a==="string"&&a.trim();}),e=(o.legacyExercises||{})[idKey(o,i)];
 if(e&&pairEq(e.cue,q.cue)&&pairEq(e.answer,q.answer))out=out.concat(e.variants||[]);
 return out;
}
function chooseDistractors(o,i,q,accepted,pool){
 var forbidden=new Set(accepted.flatMap(tokenKeys)),target=new Set(tokenKeys(q.answer)),cueWords=new Set(tokenKeys(q.cue)),ctxWords=new Set((o.dialogue||[]).flatMap(function(t){return tokenKeys(t.cue).concat(tokenKeys(t.answer));})),targetGroups=new Set();
 target.forEach(function(w){(familyBy.get(rootToken(w))||[]).forEach(function(k){targetGroups.add(k);});});
 var forbiddenRoots=new Set(Array.from(forbidden).map(rootToken));
 var limit=Number(o.stage)===1?(tokens(q.answer).length<=2?2:3):Number(o.stage)===2?4:Number(o.stage)===3?5:0;
 var list=[],seen=new Set(),seenRoots=new Set(),specific=authored[idKey(o,i)],legacy=(o.legacyExercises||{})[idKey(o,i)];
 var second=reviewedSupplement[idKey(o,i)];
 if(second&&!pairEq(second.answer,q.answer))second=null;
 var blocked=new Set((second&&second.block||[]).map(clean));
 function push(k,reason){k=clean(k);var t=pool.byToken.get(k)||(reason==="manual-review-2"?pool.byExampleToken.get(k):null);if(!t||!k||blocked.has(k)||forbidden.has(k)||forbiddenRoots.has(rootToken(k))||seen.has(k)||seenRoots.has(rootToken(k))||list.length>=limit)return;seen.add(k);seenRoots.add(rootToken(k));list.push({w:displayWord(t.w),row:t.row,reason:reason});}
 if(specific&&pairEq(specific.answer,q.answer)){specific.d.forEach(function(k){push(k,"reviewed-context");});if(specific.exclusive)return list;}
 if(legacy&&pairEq(legacy.cue,q.cue)&&pairEq(legacy.answer,q.answer))(legacy.distractors||[]).forEach(function(k){push(k,"legacy-context");});
 if(second){second.d.forEach(function(k){push(k,"manual-review-2");});if(second.exclusive)return list;}
 // When the interlocutor literally asks X or Y, the opposite expressed
 // option is good practice. Only take a lexical content token, only when
 // the canonical answer uniquely selects the other side, and never an
 // optional connective/particle.
 var stop=new Set("o e ma anche solo di a da in con senza su per il lo la i gli le un una uno del della al alla alle nel nella sul sulla è sono si sì no che chi quale quali quanto come quando dove fa ha ho hai mi ti ci vi lui lei io tu noi voi loro questo questa quello quella l d all dall dell nell sull favore grazie per favore qui adesso".split(" "));
 var ct=tokenKeys(q.cue);
 ct.forEach(function(w,j){if(w!=="o")return;
   var left=ct.slice(Math.max(0,j-4),j),right=ct.slice(j+1,j+5);
   var lset=new Set(left.map(rootToken)),rset=new Set(right.map(rootToken));
   var hasL=left.some(function(k){return !stop.has(k)&&target.has(k)&&!rset.has(rootToken(k));});
   var hasR=right.some(function(k){return !stop.has(k)&&target.has(k)&&!lset.has(rootToken(k));});
   if(hasL===hasR)return;
   var opposite=hasL?right:left.slice().reverse();
   var other=hasL?lset:rset;
   for(var z=0;z<opposite.length;z++){
     var k=opposite[z],n=list.length;
     if(!stop.has(k)&&!other.has(rootToken(k)))push(k,"explicit-cue-contrast");
     if(list.length>n)break;
   }
 });
 // Exact lexical contrast from explicit families, not random filler. Prefer
 // current scene/cue, then lesson words, then prior taught vocabulary.
 var candidates=[];
 pool.byToken.forEach(function(v,k){if(blocked.has(k)||forbidden.has(k)||forbiddenRoots.has(rootToken(k))||seen.has(k))return;
   var overlap=(familyBy.get(rootToken(k))||[]).filter(function(g){return targetGroups.has(g);});
   if(!overlap.length)return;
   // Avoid treating possessive variants or inflectional variants of an adjective
   // as a semantic wrong choice unless they actually differ in grammar.
   var score=100-v.rank*20+(cueWords.has(k)?15:0)+(ctxWords.has(k)?8:0)+(v.exact?4:0)+Math.min(overlap.length,3);
   candidates.push({k:k,score:score});
 });
 candidates.sort(function(a,b){return b.score-a.score||a.k.localeCompare(b.k,"it");});
 candidates.forEach(function(c){push(c.k,"lexical-contrast");});
 return list;
}
function prepareScene(o){
 if(!o||!Array.isArray(o.dialogue))return {turns:[],reviewRows:[]};
 var pool=poolFor(o),review=new Map();
 var turns=o.dialogue.map(function(q,i){
   var accepted=actualVariants(o,i,q),d=chooseDistractors(o,i,q,accepted,pool),scaffold=exactScaffold(o,i,q,accepted);
   d.forEach(function(x){if(!pool.sceneKeys.has(key(x.row)))review.set(key(x.row),x.row);});
   return {answer:q.answer,scaffold:scaffold,distractors:d,stage:Number(o.stage)||0};
 });
 return {turns:turns,reviewRows:Array.from(review.values())};
}
function cards(spec,assisted){
 if(!spec)return [];
 var s=assisted&&spec.scaffold||null;
 var a=s&&s.kind==="chunks"?s.chunks.map(displayPhrase):tokens(s?s.answer:spec.answer).map(displayWord);
 return a.map(function(w,i){return {w:w,i:i,kind:"answer"};}).concat(spec.distractors.map(function(d,i){return {w:d.w,i:a.length+i,kind:"distractor"};}));
}
return {clean:clean,tokens:tokens,prepareScene:prepareScene,cards:cards};
});
