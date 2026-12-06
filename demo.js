// ==========================================================
// Uni-Moov — démo interactive de l'app (données fictives)
// Tout tourne dans le navigateur : rien n'est envoyé nulle part.
// ==========================================================
(() => {
  const root = document.getElementById('app');
  if (!root) return;

  // ---------- Textes de la démo (5 langues) ----------
  const L = {
    fr: {
      hello: 'Salut Léa', pause: 'Mettre en pause', resume: 'Reprendre',
      pausedT: 'Tu es en pause', pausedS: "Plus de nouvelles propositions jusqu'à ta reprise.",
      liveT: 'Trajet en cours · {t}', liveS: '{n} arrive dans {m} min', liveArr: '{n} t\'attend au point de rendez-vous',
      rankT: 'Classement du campus', rankS: 'Tu es 3e sur 14 ce mois-ci',
      week: 'Ta semaine', thisweek: 'Cette semaine', nextweek: 'La suivante',
      out: 'Aller', ret: 'Retour', routeOut: 'Domicile → Campus', routeRet: 'Campus → Domicile',
      confirmed: 'Confirmé', pending: 'À confirmer', refused: 'Refusé', none: 'Aucun passager', paused: 'En pause',
      withDriver: 'Avec {n}', youDrive: 'Tu conduis', dur: '{m} min de trajet',
      youPay: 'Tu paies {p} au plus', youGet: 'Tu reçois au total {p}',
      accept: 'Accepter', refuse: 'Refuser', write: 'Écrire à {n}', groupChat: 'Discussion du trajet',
      you: 'Toi', home: 'Domicile · Rue de la Paix', campus: "Campus d'Annecy (USMB)", approx: 'Position approximative',
      request: 'Demande', accepted: 'Accepté', declined: 'Refusé', detour: '+{m} min',
      tMsg: 'Messages', tHome: 'Accueil', tProfile: 'Profil',
      secTrips: 'Trajets', secGroups: 'Groupes', secDm: 'Messages privés', members: '{n} membres',
      typeMsg: 'Écris un message…', send: 'Envoyer', typing: '{n} écrit…',
      q1: "J'arrive !", q2: 'Merci 🙏', q3: "J'ai 5 min de retard",
      n1: 'Salut ! Je pars de Sévrier dans 10 min.', n2: "J'arrive dans 4 min 🚗",
      h1: 'Ok pour ce soir, devant la BU ?', g1: 'Qui monte jeudi matin ?', g2: 'Moi ! 🙋',
      d1: 'Merci pour ce matin !', i1: 'Je propose le parking Bonlieu',
      r1: 'Parfait, à tout à l\'heure !', r2: 'Top 👍', r3: 'Pas de souci, je t\'attends.', r4: 'Ça marche !',
      tConfirmed: 'Trajet confirmé ✓', tRefused: 'Trajet refusé', tAccepted: 'Passager ajouté ✓', tDeclined: 'Demande refusée',
      tPaused: 'Mode pause activé', tResumed: 'Propositions réactivées', tReset: 'Démo réinitialisée',
      school: 'M1 · IAE Savoie Mont Blanc', rating: '★ 4,9 · toujours à l\'heure',
      stTrips: 'trajets', stCo2: 'kg CO₂ évités', stWallet: 'cagnotte',
      roles: 'Mes rôles', passenger: 'Passagère', driver: 'Conductrice',
      pauseMode: 'Mode pause', pauseSub: 'Vacances, partiels…', address: 'Adresse', addrSub: 'Partagée de façon approximative',
      reset: 'Réinitialiser la démo', empty: 'Aucun trajet prévu', rankTitle: 'Classement', rankSub: 'Trajets partagés ce mois-ci',
      nTrips: '{n} trajets', back: 'Retour'
    },
    en: {
      hello: 'Hi Léa', pause: 'Pause', resume: 'Resume',
      pausedT: "You're on pause", pausedS: 'No new suggestions until you resume.',
      liveT: 'Ride in progress · {t}', liveS: '{n} arrives in {m} min', liveArr: '{n} is waiting at the meeting point',
      rankT: 'Campus ranking', rankS: "You're 3rd out of 14 this month",
      week: 'Your week', thisweek: 'This week', nextweek: 'Next week',
      out: 'Outbound', ret: 'Return', routeOut: 'Home → Campus', routeRet: 'Campus → Home',
      confirmed: 'Confirmed', pending: 'To confirm', refused: 'Declined', none: 'No passengers', paused: 'Paused',
      withDriver: 'With {n}', youDrive: "You're driving", dur: '{m} min ride',
      youPay: 'You pay {p} at most', youGet: 'You receive {p} in total',
      accept: 'Accept', refuse: 'Decline', write: 'Message {n}', groupChat: 'Ride chat',
      you: 'You', home: 'Home · Rue de la Paix', campus: 'Annecy campus (USMB)', approx: 'Approximate location',
      request: 'Request', accepted: 'Accepted', declined: 'Declined', detour: '+{m} min',
      tMsg: 'Messages', tHome: 'Home', tProfile: 'Profile',
      secTrips: 'Rides', secGroups: 'Groups', secDm: 'Direct messages', members: '{n} members',
      typeMsg: 'Write a message…', send: 'Send', typing: '{n} is typing…',
      q1: "On my way!", q2: 'Thanks 🙏', q3: "I'm 5 min late",
      n1: "Hi! I'm leaving Sévrier in 10 min.", n2: "I'll be there in 4 min 🚗",
      h1: 'OK for tonight, outside the library?', g1: "Who's going Thursday morning?", g2: 'Me! 🙋',
      d1: 'Thanks for this morning!', i1: 'How about Bonlieu car park?',
      r1: 'Perfect, see you soon!', r2: 'Great 👍', r3: "No problem, I'll wait.", r4: 'Sounds good!',
      tConfirmed: 'Ride confirmed ✓', tRefused: 'Ride declined', tAccepted: 'Passenger added ✓', tDeclined: 'Request declined',
      tPaused: 'Pause mode on', tResumed: 'Suggestions back on', tReset: 'Demo reset',
      school: 'MSc 1 · IAE Savoie Mont Blanc', rating: '★ 4.9 · always on time',
      stTrips: 'rides', stCo2: 'kg CO₂ saved', stWallet: 'wallet',
      roles: 'My roles', passenger: 'Passenger', driver: 'Driver',
      pauseMode: 'Pause mode', pauseSub: 'Holidays, exams…', address: 'Address', addrSub: 'Shared approximately',
      reset: 'Reset the demo', empty: 'No rides planned', rankTitle: 'Ranking', rankSub: 'Shared rides this month',
      nTrips: '{n} rides', back: 'Back'
    },
    es: {
      hello: 'Hola Léa', pause: 'Pausar', resume: 'Reanudar',
      pausedT: 'Estás en pausa', pausedS: 'Sin nuevas propuestas hasta que vuelvas.',
      liveT: 'Trayecto en curso · {t}', liveS: '{n} llega en {m} min', liveArr: '{n} te espera en el punto de encuentro',
      rankT: 'Clasificación del campus', rankS: 'Eres 3.º de 14 este mes',
      week: 'Tu semana', thisweek: 'Esta semana', nextweek: 'La siguiente',
      out: 'Ida', ret: 'Vuelta', routeOut: 'Casa → Campus', routeRet: 'Campus → Casa',
      confirmed: 'Confirmado', pending: 'Por confirmar', refused: 'Rechazado', none: 'Sin pasajeros', paused: 'En pausa',
      withDriver: 'Con {n}', youDrive: 'Conduces tú', dur: '{m} min de trayecto',
      youPay: 'Pagas {p} como máximo', youGet: 'Recibes {p} en total',
      accept: 'Aceptar', refuse: 'Rechazar', write: 'Escribir a {n}', groupChat: 'Chat del trayecto',
      you: 'Tú', home: 'Casa · Rue de la Paix', campus: 'Campus de Annecy (USMB)', approx: 'Ubicación aproximada',
      request: 'Solicitud', accepted: 'Aceptado', declined: 'Rechazado', detour: '+{m} min',
      tMsg: 'Mensajes', tHome: 'Inicio', tProfile: 'Perfil',
      secTrips: 'Trayectos', secGroups: 'Grupos', secDm: 'Mensajes privados', members: '{n} miembros',
      typeMsg: 'Escribe un mensaje…', send: 'Enviar', typing: '{n} está escribiendo…',
      q1: '¡Ya voy!', q2: 'Gracias 🙏', q3: 'Llego 5 min tarde',
      n1: '¡Hola! Salgo de Sévrier en 10 min.', n2: 'Llego en 4 min 🚗',
      h1: '¿Vale esta tarde, delante de la biblioteca?', g1: '¿Quién sube el jueves por la mañana?', g2: '¡Yo! 🙋',
      d1: '¡Gracias por lo de esta mañana!', i1: 'Propongo el parking Bonlieu',
      r1: '¡Perfecto, hasta luego!', r2: 'Genial 👍', r3: 'Sin problema, te espero.', r4: '¡Hecho!',
      tConfirmed: 'Trayecto confirmado ✓', tRefused: 'Trayecto rechazado', tAccepted: 'Pasajero añadido ✓', tDeclined: 'Solicitud rechazada',
      tPaused: 'Modo pausa activado', tResumed: 'Propuestas reactivadas', tReset: 'Demo reiniciada',
      school: 'M1 · IAE Savoie Mont Blanc', rating: '★ 4,9 · siempre puntual',
      stTrips: 'trayectos', stCo2: 'kg CO₂ evitados', stWallet: 'monedero',
      roles: 'Mis roles', passenger: 'Pasajera', driver: 'Conductora',
      pauseMode: 'Modo pausa', pauseSub: 'Vacaciones, exámenes…', address: 'Dirección', addrSub: 'Compartida de forma aproximada',
      reset: 'Reiniciar la demo', empty: 'Ningún trayecto previsto', rankTitle: 'Clasificación', rankSub: 'Trayectos compartidos este mes',
      nTrips: '{n} trayectos', back: 'Volver'
    },
    it: {
      hello: 'Ciao Léa', pause: 'Metti in pausa', resume: 'Riprendi',
      pausedT: 'Sei in pausa', pausedS: 'Nessuna nuova proposta finché non riprendi.',
      liveT: 'Tragitto in corso · {t}', liveS: '{n} arriva tra {m} min', liveArr: '{n} ti aspetta al punto d\'incontro',
      rankT: 'Classifica del campus', rankS: 'Sei 3ª su 14 questo mese',
      week: 'La tua settimana', thisweek: 'Questa settimana', nextweek: 'La prossima',
      out: 'Andata', ret: 'Ritorno', routeOut: 'Casa → Campus', routeRet: 'Campus → Casa',
      confirmed: 'Confermato', pending: 'Da confermare', refused: 'Rifiutato', none: 'Nessun passeggero', paused: 'In pausa',
      withDriver: 'Con {n}', youDrive: 'Guidi tu', dur: '{m} min di tragitto',
      youPay: 'Paghi al massimo {p}', youGet: 'Ricevi in totale {p}',
      accept: 'Accetta', refuse: 'Rifiuta', write: 'Scrivi a {n}', groupChat: 'Chat del tragitto',
      you: 'Tu', home: 'Casa · Rue de la Paix', campus: 'Campus di Annecy (USMB)', approx: 'Posizione approssimativa',
      request: 'Richiesta', accepted: 'Accettato', declined: 'Rifiutato', detour: '+{m} min',
      tMsg: 'Messaggi', tHome: 'Home', tProfile: 'Profilo',
      secTrips: 'Tragitti', secGroups: 'Gruppi', secDm: 'Messaggi privati', members: '{n} membri',
      typeMsg: 'Scrivi un messaggio…', send: 'Invia', typing: '{n} sta scrivendo…',
      q1: 'Arrivo!', q2: 'Grazie 🙏', q3: 'Ho 5 min di ritardo',
      n1: 'Ciao! Parto da Sévrier tra 10 min.', n2: 'Arrivo tra 4 min 🚗',
      h1: 'Ok per stasera, davanti alla biblioteca?', g1: 'Chi sale giovedì mattina?', g2: 'Io! 🙋',
      d1: 'Grazie per stamattina!', i1: 'Propongo il parcheggio Bonlieu',
      r1: 'Perfetto, a dopo!', r2: 'Ottimo 👍', r3: 'Nessun problema, ti aspetto.', r4: 'Va bene!',
      tConfirmed: 'Tragitto confermato ✓', tRefused: 'Tragitto rifiutato', tAccepted: 'Passeggero aggiunto ✓', tDeclined: 'Richiesta rifiutata',
      tPaused: 'Modalità pausa attiva', tResumed: 'Proposte riattivate', tReset: 'Demo reimpostata',
      school: 'M1 · IAE Savoie Mont Blanc', rating: '★ 4,9 · sempre puntuale',
      stTrips: 'tragitti', stCo2: 'kg CO₂ evitati', stWallet: 'salvadanaio',
      roles: 'I miei ruoli', passenger: 'Passeggera', driver: 'Conducente',
      pauseMode: 'Modalità pausa', pauseSub: 'Vacanze, esami…', address: 'Indirizzo', addrSub: 'Condiviso in modo approssimativo',
      reset: 'Reimposta la demo', empty: 'Nessun tragitto previsto', rankTitle: 'Classifica', rankSub: 'Tragitti condivisi questo mese',
      nTrips: '{n} tragitti', back: 'Indietro'
    },
    de: {
      hello: 'Hallo Léa', pause: 'Pausieren', resume: 'Fortsetzen',
      pausedT: 'Du pausierst', pausedS: 'Keine neuen Vorschläge, bis du fortsetzt.',
      liveT: 'Fahrt läuft · {t}', liveS: '{n} ist in {m} Min. da', liveArr: '{n} wartet am Treffpunkt',
      rankT: 'Campus-Rangliste', rankS: 'Du bist diesen Monat 3. von 14',
      week: 'Deine Woche', thisweek: 'Diese Woche', nextweek: 'Nächste Woche',
      out: 'Hinfahrt', ret: 'Rückfahrt', routeOut: 'Zuhause → Campus', routeRet: 'Campus → Zuhause',
      confirmed: 'Bestätigt', pending: 'Zu bestätigen', refused: 'Abgelehnt', none: 'Keine Mitfahrenden', paused: 'Pausiert',
      withDriver: 'Mit {n}', youDrive: 'Du fährst', dur: '{m} Min. Fahrt',
      youPay: 'Du zahlst höchstens {p}', youGet: 'Du erhältst insgesamt {p}',
      accept: 'Annehmen', refuse: 'Ablehnen', write: '{n} schreiben', groupChat: 'Fahrt-Chat',
      you: 'Du', home: 'Zuhause · Rue de la Paix', campus: 'Campus Annecy (USMB)', approx: 'Ungefährer Standort',
      request: 'Anfrage', accepted: 'Angenommen', declined: 'Abgelehnt', detour: '+{m} Min.',
      tMsg: 'Nachrichten', tHome: 'Start', tProfile: 'Profil',
      secTrips: 'Fahrten', secGroups: 'Gruppen', secDm: 'Direktnachrichten', members: '{n} Mitglieder',
      typeMsg: 'Nachricht schreiben…', send: 'Senden', typing: '{n} schreibt…',
      q1: 'Bin unterwegs!', q2: 'Danke 🙏', q3: 'Ich bin 5 Min. später',
      n1: 'Hi! Ich fahre in 10 Min. in Sévrier los.', n2: 'Bin in 4 Min. da 🚗',
      h1: 'Passt heute Abend vor der Bibliothek?', g1: 'Wer fährt Donnerstagmorgen mit?', g2: 'Ich! 🙋',
      d1: 'Danke für heute Morgen!', i1: 'Wie wäre der Parkplatz Bonlieu?',
      r1: 'Perfekt, bis gleich!', r2: 'Super 👍', r3: 'Kein Problem, ich warte.', r4: 'Passt!',
      tConfirmed: 'Fahrt bestätigt ✓', tRefused: 'Fahrt abgelehnt', tAccepted: 'Mitfahrer*in hinzugefügt ✓', tDeclined: 'Anfrage abgelehnt',
      tPaused: 'Pausenmodus an', tResumed: 'Vorschläge wieder an', tReset: 'Demo zurückgesetzt',
      school: 'M1 · IAE Savoie Mont Blanc', rating: '★ 4,9 · immer pünktlich',
      stTrips: 'Fahrten', stCo2: 'kg CO₂ gespart', stWallet: 'Guthaben',
      roles: 'Meine Rollen', passenger: 'Mitfahrerin', driver: 'Fahrerin',
      pauseMode: 'Pausenmodus', pauseSub: 'Ferien, Prüfungen…', address: 'Adresse', addrSub: 'Nur ungefähr geteilt',
      reset: 'Demo zurücksetzen', empty: 'Keine Fahrten geplant', rankTitle: 'Rangliste', rankSub: 'Geteilte Fahrten diesen Monat',
      nTrips: '{n} Fahrten', back: 'Zurück'
    }
  };


  // Textes de la page (hors application)
  const P = {
    fr: { arrival: 'Arrivée', pickup: 'Départ', requests: 'Demandes', pBack: 'Retour au site', pSignup: 'Me pré-inscrire', pEyebrow: 'Démo interactive', pTitle: 'Teste Uni-Moov comme si tu y étais',
      pLead: "Utilise l'écran comme ton téléphone. Toutes les données sont fictives.", pFake: 'Données fictives', pHelp: 'Ta mission', pGo: "C'est parti",
      mTitle: 'Ta mission', mProg: '{n} sur 4', m1: 'Confirme un trajet « À confirmer »', m2: 'Accepte un passager sur ton trajet retour',
      m3: 'Envoie un message à Nathan', m4: 'Active le mode pause dans ton profil',
      win: 'Bravo, tu as tout testé ! 🎉', winS: 'Prêt·e pour la vraie version ?', winCta: 'Je me pré-inscris', restart: 'Recommencer',
      pageTitle: 'Démo · Uni-Moov', appAria: "Démo de l'application Uni-Moov", lang: 'Langue', priceTag: 'Prix de ta part' },
    en: { arrival: 'Arrival', pickup: 'Departure', requests: 'Requests', pBack: 'Back to site', pSignup: 'Pre-register', pEyebrow: 'Interactive demo', pTitle: 'Try Uni-Moov as if you were there',
      pLead: 'Use the screen like your phone. All data is fictional.', pFake: 'Fictional data', pHelp: 'Your mission', pGo: "Let's go",
      mTitle: 'Your mission', mProg: '{n} of 4', m1: 'Confirm a ride marked “To confirm”', m2: 'Accept a passenger on your return ride',
      m3: 'Send a message to Nathan', m4: 'Turn on pause mode in your profile',
      win: 'Well done, you tried it all! 🎉', winS: 'Ready for the real thing?', winCta: 'Pre-register', restart: 'Start over',
      pageTitle: 'Demo · Uni-Moov', appAria: 'Uni-Moov app demo', lang: 'Language', priceTag: 'Your share' },
    es: { arrival: 'Llegada', pickup: 'Salida', requests: 'Solicitudes', pBack: 'Volver al sitio', pSignup: 'Preinscribirme', pEyebrow: 'Demo interactiva', pTitle: 'Prueba Uni-Moov como si estuvieras allí',
      pLead: 'Usa la pantalla como tu móvil. Todos los datos son ficticios.', pFake: 'Datos ficticios', pHelp: 'Tu misión', pGo: '¡Vamos!',
      mTitle: 'Tu misión', mProg: '{n} de 4', m1: 'Confirma un trayecto «Por confirmar»', m2: 'Acepta un pasajero en tu trayecto de vuelta',
      m3: 'Envía un mensaje a Nathan', m4: 'Activa el modo pausa en tu perfil',
      win: '¡Bravo, lo has probado todo! 🎉', winS: '¿Listo/a para la versión real?', winCta: 'Me preinscribo', restart: 'Empezar de nuevo',
      pageTitle: 'Demo · Uni-Moov', appAria: 'Demo de la app Uni-Moov', lang: 'Idioma', priceTag: 'Tu parte' },
    it: { arrival: 'Arrivo', pickup: 'Partenza', requests: 'Richieste', pBack: 'Torna al sito', pSignup: 'Preiscrivimi', pEyebrow: 'Demo interattiva', pTitle: 'Prova Uni-Moov come se fossi lì',
      pLead: 'Usa lo schermo come il tuo telefono. Tutti i dati sono fittizi.', pFake: 'Dati fittizi', pHelp: 'La tua missione', pGo: 'Via!',
      mTitle: 'La tua missione', mProg: '{n} su 4', m1: 'Conferma un tragitto «Da confermare»', m2: 'Accetta un passeggero sul tuo ritorno',
      m3: 'Invia un messaggio a Nathan', m4: 'Attiva la modalità pausa nel profilo',
      win: 'Bravo, hai provato tutto! 🎉', winS: 'Pronto/a per la versione vera?', winCta: 'Mi preiscrivo', restart: 'Ricomincia',
      pageTitle: 'Demo · Uni-Moov', appAria: "Demo dell'app Uni-Moov", lang: 'Lingua', priceTag: 'La tua quota' },
    de: { arrival: 'Ankunft', pickup: 'Abfahrt', requests: 'Anfragen', pBack: 'Zurück zur Website', pSignup: 'Voranmelden', pEyebrow: 'Interaktive Demo', pTitle: 'Teste Uni-Moov, als wärst du dabei',
      pLead: 'Bediene den Bildschirm wie dein Handy. Alle Daten sind fiktiv.', pFake: 'Fiktive Daten', pHelp: 'Deine Mission', pGo: "Los geht's",
      mTitle: 'Deine Mission', mProg: '{n} von 4', m1: 'Bestätige eine Fahrt „Zu bestätigen“', m2: 'Nimm jemanden auf deiner Rückfahrt mit',
      m3: 'Schreib Nathan eine Nachricht', m4: 'Aktiviere den Pausenmodus im Profil',
      win: 'Super, du hast alles getestet! 🎉', winS: 'Bereit für die echte Version?', winCta: 'Jetzt voranmelden', restart: 'Neu starten',
      pageTitle: 'Demo · Uni-Moov', appAria: 'Demo der Uni-Moov-App', lang: 'Sprache', priceTag: 'Dein Anteil' }
  };
  for (const l in P) Object.assign(L[l], P[l]);

  // ---------- Langue ----------
  const LANGS = Object.keys(L);
  const store = {
    get() { try { return localStorage.getItem('um-lang'); } catch (e) { return null; } },
    set(v) { try { localStorage.setItem('um-lang', v); } catch (e) { /* stockage indisponible */ } }
  };
  let lang = (() => {
    const saved = store.get();
    if (LANGS.includes(saved)) return saved;
    for (const p of navigator.languages || [navigator.language || 'fr']) {
      const c = String(p).slice(0, 2).toLowerCase();
      if (LANGS.includes(c)) return c;
    }
    return 'fr';
  })();

  const tr = (k, vars) => {
    let s = L[lang][k] ?? L.fr[k] ?? k;
    if (vars) for (const v in vars) s = s.replace('{' + v + '}', vars[v]);
    return s;
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = n => new Intl.NumberFormat(lang, { style: 'currency', currency: 'EUR' }).format(n);
  const dayDate = (w, d) => new Date(2027, 0, 11 + w * 7 + d);        // semaine du lundi 11 janvier 2027
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const dayLong = (w, d) => cap(dayDate(w, d).toLocaleDateString(lang, { weekday: 'long', day: 'numeric', month: 'long' }));
  const dayShort = (w, d) => dayDate(w, d).toLocaleDateString(lang, { weekday: 'short', day: 'numeric', month: 'short' });
  const hm = m => new Date(2027, 0, 11, Math.floor(m / 60), m % 60).toLocaleTimeString(lang, { hour: 'numeric', minute: '2-digit' });
  const ico = id => `<svg aria-hidden="true"><use href="#${id}"/></svg>`;

  // ---------- Données fictives ----------
  const fresh = () => ({
    screen: 'home', param: null, history: [], week: 0, paused: false,
    roles: { passenger: true, driver: true }, live: 4,
    trips: [
      { id: 't1', w: 0, d: 0, at: 480, dur: 14, dir: 'out', role: 'p', driver: 'Nathan', from: 'Sévrier', status: 'confirmed', price: 1.12 },
      { id: 't2', w: 0, d: 0, at: 1050, dur: 32, dir: 'ret', role: 'd', status: 'pending',
        reqs: [{ n: 'Hugo', rate: '4,8', extra: 2, gain: 0.84, st: 'pending', from: 'Seynod' }, { n: 'Inès', rate: '4,6', extra: 3, gain: 0.68, st: 'pending', from: 'Parking Bonlieu' }] },
      { id: 't3', w: 0, d: 1, at: 600, dur: 18, dir: 'out', role: 'p', driver: 'Inès', from: 'Cran-Gevrier', status: 'pending', price: 0.96 },
      { id: 't4', w: 0, d: 2, at: 480, dur: 14, dir: 'out', role: 'p', driver: 'Nathan', from: 'Sévrier', status: 'pending', price: 1.12 },
      { id: 't5', w: 0, d: 3, at: 1020, dur: 20, dir: 'ret', role: 'p', driver: 'Hugo', from: 'Seynod', status: 'confirmed', price: 0.88 },
      { id: 't6', w: 1, d: 0, at: 480, dur: 14, dir: 'out', role: 'p', driver: 'Nathan', from: 'Sévrier', status: 'pending', price: 1.12 },
      { id: 't7', w: 1, d: 1, at: 1080, dur: 30, dir: 'ret', role: 'd', status: 'pending',
        reqs: [{ n: 'Chloé', rate: '4,9', extra: 4, gain: 0.92, st: 'pending', from: 'Meythet' }] },
      { id: 't8', w: 1, d: 3, at: 600, dur: 18, dir: 'out', role: 'p', driver: 'Inès', from: 'Cran-Gevrier', status: 'pending', price: 0.96 }
    ],
    convs: [
      { id: 'c1', kind: 'trip', trip: 't1', with: 'Nathan', unread: 2, msgs: [{ who: 'Nathan', k: 'n1' }, { who: 'Nathan', k: 'n2' }], rep: 0 },
      { id: 'c2', kind: 'trip', trip: 't2', with: 'Hugo', unread: 0, msgs: [{ who: 'Hugo', k: 'h1' }], rep: 1 },
      { id: 'c3', kind: 'group', title: "Covoit' IAE", with: 'Hugo', n: 4, unread: 5, msgs: [{ who: 'Inès', k: 'g1' }, { who: 'Hugo', k: 'g2' }], rep: 2 },
      { id: 'c4', kind: 'dm', with: 'Hugo', unread: 0, msgs: [{ who: 'Hugo', k: 'd1' }], rep: 3 },
      { id: 'c5', kind: 'dm', with: 'Inès', unread: 0, msgs: [{ who: 'Inès', k: 'i1' }], rep: 0 }
    ],
    typing: null,
    done: {}
  });
  let S = fresh();
  const trip = id => S.trips.find(x => x.id === id);
  const conv = id => S.convs.find(x => x.id === id);

  const status = t => {
    if (t.role !== 'd') return t.status;
    if (t.reqs.some(r => r.st === 'pending')) return 'pending';
    return t.reqs.some(r => r.st === 'accepted') ? 'confirmed' : 'none';
  };
  const chip = st => {
    const cls = { confirmed: 'ok', refused: 'off', none: 'off', paused: 'wait' }[st] || '';
    return `<span class="a-chip ${cls}">${st === 'confirmed' ? ico('i-check') : ''}${tr(st)}</span>`;
  };
  const tripTitle = t => `${tr(t.dir)} · ${dayShort(t.w, t.d)}`;

  // ---------- Mission ----------
  function complete(step) {
    if (S.done[step]) return;
    S.done[step] = true;
    renderMission();
  }
  function renderMission() {
    const n = Object.keys(S.done).length;
    const items = ['m1', 'm2', 'm3', 'm4'].map((k, i) => {
      const ok = S.done[i + 1];
      return `<li class="${ok ? 'done' : ''}"><span class="n">${ok ? ico('i-check') : i + 1}</span><span class="txt">${tr(k)}</span></li>`;
    }).join('');
    const html = `<div class="d-mission-head"><b>${tr('mTitle')}</b><span>${tr('mProg', { n })}</span></div>
      <div class="d-progress"><i style="width:${n * 25}%"></i></div>
      <ol class="d-tips">${items}</ol>
      ${n === 4 ? `<div class="d-win"><b>${tr('win')}</b><p>${tr('winS')}</p><a class="d-btn" href="index.html#preinscription">${tr('winCta')}${ico('i-arrow')}</a></div>` : ''}
      <div class="d-mission-actions">
        ${n < 4 ? `<a class="d-btn d-btn-primary" href="index.html#preinscription">${tr('winCta')}${ico('i-arrow')}</a>` : ''}
        <button type="button" class="d-btn d-btn-outline" data-restart>${ico('i-reset')}${tr('restart')}</button>
      </div>`;
    document.querySelectorAll('[data-mission]').forEach(el => { el.innerHTML = html; });
    document.querySelectorAll('[data-count]').forEach(el => { el.textContent = `${n}/4`; });
  }

  // ---------- Navigation interne ----------
  const go = (screen, param = null) => { S.history.push([S.screen, S.param]); S.screen = screen; S.param = param; render(true); };
  const back = () => { const p = S.history.pop() || ['home', null]; S.screen = p[0]; S.param = p[1]; render(true); };
  const tab = screen => { S.history = []; S.screen = screen; S.param = null; render(true); };

  let toastTimer;
  const toast = msg => {
    const el = root.querySelector('.a-toast');
    if (!el) return;
    el.textContent = msg; el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  };

  // ---------- Carte schématique (lac d'Annecy stylisé) ----------
  function map(stops) {
    const pts = [[318, 34], [250, 70], [196, 96], [150, 118], [96, 160]];
    const route = [pts[0], ...pts.slice(1, 1 + stops), pts[4]];
    const d = route.map((p, i) => (i ? 'L' : 'M') + p.join(' ')).join(' ');
    const mid = route.slice(1, -1).map((p, i) =>
      `<circle cx="${p[0]}" cy="${p[1]}" r="11" fill="#fff" stroke="#6C47F0" stroke-width="3"/><text x="${p[0]}" y="${p[1] + 4.5}" font-size="12" font-weight="700" text-anchor="middle" fill="#6C47F0" font-family="Outfit, sans-serif">${i + 1}</text>`).join('');
    return `<div class="a-map"><svg viewBox="0 0 390 200" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <path d="M300 200 C290 160 320 140 360 130 C380 126 400 120 400 120 V200 Z" fill="#D6E6FB"/>
      <g stroke="#fff" stroke-width="12" fill="none" stroke-linecap="round"><path d="M-10 52 L400 82"/><path d="M-10 150 L300 128"/><path d="M72 -10 L104 210"/><path d="M226 -10 L208 210"/><path d="M330 -10 L300 120"/></g>
      <g stroke="#DCD3FF" stroke-width="5" fill="none"><path d="M-10 102 L400 110"/><path d="M150 -10 L160 210"/></g>
      <path d="${d}" stroke="#6C47F0" stroke-width="5" fill="none" stroke-linecap="round" stroke-linejoin="round" class="a-route-line"/>
      <circle cx="${route[0][0]}" cy="${route[0][1]}" r="13" fill="#6C47F0"/><path d="M${route[0][0] - 6} ${route[0][1] + 3} h12 v-4 l-2-4 h-8 l-2 4z" fill="#fff"/>
      ${mid}
      <circle cx="${route.at(-1)[0]}" cy="${route.at(-1)[1]}" r="13" fill="#6C47F0"/><path d="M${route.at(-1)[0] - 7} ${route.at(-1)[1] - 1} l7-4 7 4-7 4z" fill="#fff"/>
    </svg></div>`;
  }

  // ---------- Écrans ----------
  const bar = (title, extra = '') => `<div class="a-bar"><button type="button" class="a-iconbtn" data-act="back" aria-label="${tr('back')}">${ico('i-back')}</button>${extra}<h2>${esc(title)}</h2></div>`;

  function screenHome() {
    const lt = trip('t1');
    const visible = S.trips.filter(t => t.w === S.week && (t.role === 'p' ? S.roles.passenger : S.roles.driver));
    const days = [...new Set(visible.map(t => t.d))].sort();
    const list = days.length ? days.map(d => `<div class="a-day">${dayLong(S.week, d)}</div>` +
      visible.filter(t => t.d === d).sort((a, b) => a.at - b.at).map(t => {
        const raw = status(t);
        const st = S.paused && raw === 'pending' ? 'paused' : raw;
        const meta = t.role === 'd'
          ? `${tr('youDrive')} · ${t.reqs.filter(r => r.st !== 'declined').map(r => r.n).join(', ') || '—'}`
          : `${tr('withDriver', { n: t.driver })} · ${money(t.price)}`;
        return `<button type="button" class="a-trip${raw === 'refused' || raw === 'none' ? ' a-dim' : ''}" data-act="trip" data-id="${t.id}">
          <div class="a-trip-top"><span class="a-time">${ico(t.role === 'd' ? 'i-car-o' : 'i-walk')}${hm(t.at)}</span>${chip(st)}</div>
          <div class="a-route">${tr(t.dir === 'out' ? 'routeOut' : 'routeRet')}</div>
          <div class="a-meta">${meta}</div></button>`;
      }).join('')).join('') : `<p class="a-empty">${tr('empty')}</p>`;

    return `<div class="a-scroll">
      <div class="a-top"><div><small>${dayLong(0, 0)}</small><h1>${tr('hello')}</h1></div>
        <button type="button" class="a-wallet" data-act="tab" data-to="profile">${ico('i-piggy')}${money(12.4)}</button></div>
      <button type="button" class="a-pause" data-act="pause">${ico(S.paused ? 'i-play' : 'i-pause')}${tr(S.paused ? 'resume' : 'pause')}</button>
      ${S.paused ? `<div class="a-banner">${ico('i-pause')}<div><b>${tr('pausedT')}</b><small>${tr('pausedS')}</small></div></div>` : ''}
      ${lt.status === 'confirmed' && S.roles.passenger ? `<button type="button" class="a-live" data-act="trip" data-id="t1">
        <span class="a-av">N</span>
        <div><b><span class="a-pulse"></span>${tr('liveT', { t: hm(lt.at) })}</b><small>${S.live > 0 ? tr('liveS', { n: 'Nathan', m: S.live }) : tr('liveArr', { n: 'Nathan' })}</small></div>
        ${ico('i-chev')}</button>` : ''}
      <button type="button" class="a-card" data-act="go" data-to="rank">
        <span class="a-sq">${ico('i-chart')}</span><div><b>${tr('rankT')}</b><small>${tr('rankS')}</small></div><span class="big">3</span></button>
      <div class="a-h">${tr('week')}</div>
      <div class="a-seg" role="tablist">
        <button type="button" role="tab" aria-selected="${S.week === 0}" data-act="week" data-w="0">${tr('thisweek')}</button>
        <button type="button" role="tab" aria-selected="${S.week === 1}" data-act="week" data-w="1">${tr('nextweek')}</button>
      </div>
      ${list}
    </div>`;
  }

  function screenTrip(id) {
    const t = trip(id);
    const st = status(t);
    let body = `<div class="a-sheet-top"><span class="t">${hm(t.at)}</span>${chip(S.paused && st === 'pending' ? 'paused' : st)}</div>
      <div class="a-sub">${tr(t.dir === 'out' ? 'routeOut' : 'routeRet')} · ${tr('dur', { m: t.dur })}</div>`;
    let actions = '';

    if (t.role === 'p') {
      const home = t.dir === 'out' ? t.at - t.dur + 4 : t.at + t.dur - 4;
      body += `<div class="a-price">${ico('i-piggy')}${tr('youPay', { p: money(t.price) })}</div>`;
      const steps = [
        `<div class="a-step"><span class="a-dot fill">${ico('i-car')}</span><div><b>${t.driver}</b><small>${t.from}</small></div><span class="r">${hm(t.dir === 'out' ? t.at - t.dur : t.at + t.dur)}</span></div>`,
        `<div class="a-step"><span class="a-dot">1</span><div><b>${tr('you')}</b><small>${tr('home')}</small></div><span class="r">${hm(home)}</span></div>`,
        `<div class="a-step"><span class="a-dot fill">${ico('i-cap')}</span><div><b>${tr('campus')}</b><small>${tr(t.dir === 'out' ? 'arrival' : 'pickup')}</small></div><span class="r">${hm(t.at)}</span></div>`
      ];
      if (t.dir === 'ret') steps.reverse();
      body += `<div class="a-steps">${steps.join('')}</div>`;
      if (st === 'pending') {
        actions = `<button type="button" class="a-btn ghost" data-act="refuse" data-id="${t.id}">${tr('refuse')}</button>
                   <button type="button" class="a-btn pri" data-act="accept" data-id="${t.id}"${S.paused ? ' disabled' : ''}>${ico('i-check')}${tr('accept')}</button>`;
      } else if (st === 'confirmed') {
        actions = `<button type="button" class="a-btn sec" data-act="chat-trip" data-id="${t.id}">${ico('i-msg')}${tr('write', { n: t.driver })}</button>`;
      }
    } else {
      const gain = t.reqs.filter(r => r.st === 'accepted').reduce((a, r) => a + r.gain, 0);
      body += `<div class="a-price">${ico('i-piggy')}${tr('youGet', { p: money(gain) })}</div>`;
      body += `<div class="a-label">${tr('requests')}</div>`;
      body += t.reqs.map((r, i) => `<div class="a-req${r.st === 'declined' ? ' a-dim' : ''}"><span class="a-av">${r.n[0]}</span>
        <div><b>${r.n}</b><small>★ ${r.rate} · ${tr('detour', { m: r.extra })} · ${money(r.gain)}</small></div>
        ${r.st === 'pending'
          ? `<span class="a-yn"><button type="button" class="a-no" data-act="req" data-id="${t.id}" data-i="${i}" data-v="declined" aria-label="${tr('refuse')} ${r.n}">${ico('i-close')}</button><button type="button" class="a-yes" data-act="req" data-id="${t.id}" data-i="${i}" data-v="accepted" aria-label="${tr('accept')} ${r.n}">${ico('i-check')}</button></span>`
          : `<span class="a-chip ${r.st === 'accepted' ? 'ok' : 'off'}">${tr(r.st)}</span>`}</div>`).join('');
      const kept = t.reqs.filter(r => r.st !== 'declined');
      body += `<div class="a-steps">
        <div class="a-step"><span class="a-dot fill">${ico('i-cap')}</span><div><b>${tr('campus')}</b><small>${tr('pickup')}</small></div><span class="r">${hm(t.at)}</span></div>
        ${kept.map((r, i) => `<div class="a-step"><span class="a-dot">${i + 1}</span><div><b>${r.n}</b><small>${r.from}</small></div><span class="r">${hm(t.at + 8 + i * 7)}</span></div>`).join('')}
        <div class="a-step"><span class="a-dot fill">${ico('i-car')}</span><div><b>${tr('you')}</b><small>${tr('home')}</small></div><span class="r">${hm(t.at + t.dur)}</span></div></div>`;
      if (t.id === 't2' && st === 'confirmed') actions = `<button type="button" class="a-btn sec" data-act="chat" data-id="c2">${ico('i-msg')}${tr('groupChat')}</button>`;
    }
    const stops = t.role === 'p' ? 1 : t.reqs.filter(r => r.st !== 'declined').length;
    return `${bar(tripTitle(t))}<div class="a-scroll flush">${map(stops)}<div class="a-sheet">${body}</div></div>
      ${actions ? `<div class="a-actions">${actions}</div>` : ''}`;
  }

  const convTitle = c => (c.kind === 'trip' ? tripTitle(trip(c.trip)) : c.kind === 'group' ? c.title : c.with);
  function lastLine(c) {
    if (S.typing === c.id) return `<i>${tr('typing', { n: c.with })}</i>`;
    const m = c.msgs.at(-1);
    if (!m) return tr('members', { n: c.n || 2 });
    const txt = m.k ? tr(m.k) : esc(m.txt);
    if (!m.who) return `${tr('you')} : ${txt}`;
    return c.kind === 'dm' ? txt : `${m.who} : ${txt}`;
  }
  const convAv = c => `<span class="a-av">${c.kind === 'trip' ? ico('i-car-o') : c.kind === 'group' ? ico('i-users') : c.with[0]}</span>`;

  function screenMessages() {
    const item = c => `<button type="button" class="a-list-item" data-act="chat" data-id="${c.id}">${convAv(c)}
      <div class="txt"><b>${esc(convTitle(c))}</b><small>${lastLine(c)}</small></div>
      ${c.unread ? `<span class="a-badge">${c.unread}</span>` : ''}</button>`;
    const sec = (kind, label) => {
      const cs = S.convs.filter(c => c.kind === kind);
      return cs.length ? `<div class="a-label">${tr(label)}</div>${cs.map(item).join('')}` : '';
    };
    return `<div class="a-scroll"><div class="a-top"><div><h1>${tr('tMsg')}</h1></div></div>
      ${sec('trip', 'secTrips')}${sec('group', 'secGroups')}${sec('dm', 'secDm')}</div>`;
  }

  function screenChat(id) {
    const c = conv(id);
    c.unread = 0;
    const bubbles = c.msgs.map(m => {
      const txt = m.k ? tr(m.k) : esc(m.txt);
      return m.who ? `<div class="a-bub them">${c.kind !== 'dm' ? `<small>${m.who}</small>` : ''}${txt}</div>` : `<div class="a-bub me">${txt}</div>`;
    }).join('') + (S.typing === id ? `<div class="a-bub them a-typing" aria-label="${tr('typing', { n: c.with })}"><span></span><span></span><span></span></div>` : '');
    return `${bar(convTitle(c), convAv(c))}
      <div class="a-chat">${bubbles}</div>
      <div class="a-quick">${['q1', 'q2', 'q3'].map(q => `<button type="button" data-act="quick" data-q="${q}">${tr(q)}</button>`).join('')}</div>
      <form class="a-compose" data-chat-form="${id}">
        <input type="text" maxlength="200" autocomplete="off" enterkeyhint="send" placeholder="${tr('typeMsg')}" aria-label="${tr('typeMsg')}">
        <button type="submit" aria-label="${tr('send')}">${ico('i-arrow')}</button>
      </form>`;
  }

  function screenProfile() {
    const sw = (act, on, label, sub) => `<button type="button" class="a-set" data-act="${act}" role="switch" aria-checked="${on}">
      <div><b>${label}</b>${sub ? `<small>${sub}</small>` : ''}</div><span class="a-switch${on ? ' on' : ''}"></span></button>`;
    return `<div class="a-scroll">
      <div class="a-prof"><span class="a-av">L</span><div><b>Léa Martin</b><small>${tr('school')}</small><small class="rate">${tr('rating')}</small></div></div>
      <div class="a-stats">
        <div><b>23</b><small>${tr('stTrips')}</small></div>
        <div><b>41</b><small>${tr('stCo2')}</small></div>
        <div><b>${money(12.4)}</b><small>${tr('stWallet')}</small></div>
      </div>
      <div class="a-label">${tr('roles')}</div>
      <div class="a-group">${sw('role-p', S.roles.passenger, tr('passenger'))}${sw('role-d', S.roles.driver, tr('driver'))}</div>
      <div class="a-group">${sw('pause', S.paused, tr('pauseMode'), tr('pauseSub'))}</div>
      <div class="a-label">${tr('address')}</div>
      <div class="a-group"><div class="a-set"><div><b>Rue de la Paix, Annecy</b><small>${ico('i-shield')}${tr('addrSub')}</small></div></div></div>
      <button type="button" class="a-link" data-act="reset">${ico('i-reset')}${tr('reset')}</button>
    </div>`;
  }

  function screenRank() {
    const rows = [['Nathan', 31], ['Inès', 27], [tr('you'), 23, true], ['Hugo', 19], ['Chloé', 16], ['Malo', 12], ['Sarah', 9]];
    return `${bar(tr('rankTitle'))}<div class="a-scroll"><p class="a-sub">${tr('rankSub')}</p>
      ${rows.map(([n, c, me], i) => `<div class="a-rank${me ? ' me' : ''}"><span class="pos">${i + 1}</span><span class="a-av">${n[0]}</span><b>${n}</b><small>${tr('nTrips', { n: c })}</small></div>`).join('')}
    </div>`;
  }

  // ---------- Rendu ----------
  function render(newScreen) {
    const prev = root.querySelector('.a-scroll, .a-chat');
    const keep = !newScreen && prev ? prev.scrollTop : 0;
    const draft = root.querySelector('.a-compose input')?.value || '';
    const hadFocus = !!document.activeElement?.closest('.a-compose');
    const views = { trip: screenTrip, messages: screenMessages, chat: screenChat, profile: screenProfile, rank: screenRank };
    const html = (views[S.screen] || screenHome)(S.param);
    const unread = S.convs.reduce((a, c) => a + c.unread, 0);
    const active = ['chat', 'messages'].includes(S.screen) ? 'messages' : S.screen === 'profile' ? 'profile' : 'home';
    const tabBtn = (to, icon, label, extra = '') => `<button type="button" data-act="tab" data-to="${to}" class="${active === to ? 'on' : ''}"${active === to ? ' aria-current="page"' : ''}>${ico(icon)}<span>${tr(label)}</span>${extra}</button>`;
    const tabbar = ['chat', 'trip'].includes(S.screen) ? '' : `<nav class="a-tabbar">
      ${tabBtn('messages', 'i-msg', 'tMsg', unread ? `<i class="dot">${unread}</i>` : '')}${tabBtn('home', 'i-car-o', 'tHome')}${tabBtn('profile', 'i-user', 'tProfile')}</nav>`;
    const statusBar = `<div class="a-status" aria-hidden="true"><span>9:41</span><span class="ic"><span class="sig"><i style="height:4px"></i><i style="height:6px"></i><i style="height:8px"></i><i style="height:11px"></i></span><span class="bat"><i></i></span></span></div>`;
    root.classList.toggle('home-bg', !['trip', 'chat', 'rank'].includes(S.screen));
    root.innerHTML = statusBar + `<div class="a-screen${newScreen ? '' : ' a-noanim'}">${html}</div>${tabbar}<div class="a-toast" role="status" aria-live="polite"></div>`;
    const sc = root.querySelector('.a-chat') || root.querySelector('.a-scroll');
    if (sc) sc.scrollTop = S.screen === 'chat' ? sc.scrollHeight : keep;
    const inp = root.querySelector('.a-compose input');
    if (inp) { inp.value = draft; if (hadFocus) inp.focus(); }
  }

  // ---------- Messages ----------
  function send(id, text) {
    const c = conv(id);
    text = String(text).trim();
    if (!text) return;
    c.msgs.push({ txt: text });
    if (c.with === 'Nathan') complete(3);
    render();
    const replies = ['r1', 'r2', 'r3', 'r4'];
    setTimeout(() => { S.typing = id; render(); }, 600);
    setTimeout(() => {
      S.typing = null;
      c.msgs.push({ who: c.with, k: replies[c.rep++ % replies.length] });
      if (!(S.screen === 'chat' && S.param === id)) c.unread++;
      render();
    }, 1900);
  }

  // ---------- Actions ----------
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-act]');
    if (!b || b.disabled) return;
    const id = b.dataset.id;
    switch (b.dataset.act) {
      case 'back': back(); break;
      case 'tab': tab(b.dataset.to); break;
      case 'go': go(b.dataset.to); break;
      case 'trip': go('trip', id); break;
      case 'week': S.week = +b.dataset.w; render(); break;
      case 'pause':
        S.paused = !S.paused;
        if (S.paused) complete(4);
        render(); toast(tr(S.paused ? 'tPaused' : 'tResumed'));
        break;
      case 'role-p': S.roles.passenger = !S.roles.passenger; render(); break;
      case 'role-d': S.roles.driver = !S.roles.driver; render(); break;
      case 'accept': trip(id).status = 'confirmed'; complete(1); render(); toast(tr('tConfirmed')); break;
      case 'refuse': trip(id).status = 'refused'; render(); toast(tr('tRefused')); break;
      case 'req': {
        trip(id).reqs[+b.dataset.i].st = b.dataset.v;
        if (b.dataset.v === 'accepted') complete(2);
        render(); toast(tr(b.dataset.v === 'accepted' ? 'tAccepted' : 'tDeclined'));
        break;
      }
      case 'chat': go('chat', id); break;
      case 'chat-trip': {
        const t = trip(id);
        let c = S.convs.find(x => x.kind === 'trip' && x.trip === id);
        if (!c) { c = { id: 'c' + id, kind: 'trip', trip: id, with: t.driver, unread: 0, msgs: [], rep: 2 }; S.convs.unshift(c); }
        go('chat', c.id);
        break;
      }
      case 'quick': send(S.param, tr(b.dataset.q)); break;
      case 'reset': restart(); break;
    }
  });
  root.addEventListener('submit', e => {
    const f = e.target.closest('[data-chat-form]');
    if (!f) return;
    e.preventDefault();
    const inp = f.querySelector('input');
    const v = inp.value;
    inp.value = '';
    send(f.dataset.chatForm, v);
  });

  function restart() { S = fresh(); render(true); renderMission(); toast(tr('tReset')); }
  document.addEventListener('click', e => { if (e.target.closest('[data-restart]')) { restart(); closeSheet(); } });

  // Le conducteur se rapproche (minuterie fictive)
  setInterval(() => { if (S.live > 0) { S.live--; if (S.screen === 'home') render(); } }, 12000);

  // ---------- Page : langue et panneau mission (mobile) ----------
  function applyPage() {
    document.documentElement.lang = lang;
    document.title = tr('pageTitle');
    document.querySelectorAll('[data-t]').forEach(el => { el.textContent = tr(el.dataset.t); });
    root.setAttribute('aria-label', tr('appAria'));
    const sel = document.getElementById('langSelect');
    sel.value = lang; sel.setAttribute('aria-label', tr('lang'));
  }
  document.getElementById('langSelect').addEventListener('change', e => {
    lang = LANGS.includes(e.target.value) ? e.target.value : 'fr';
    store.set(lang);
    applyPage(); render(); renderMission();
  });

  const sheet = document.getElementById('sheet');
  const openSheet = () => { sheet.hidden = false; document.getElementById('sheetGo').focus(); };
  function closeSheet() { sheet.hidden = true; }
  document.getElementById('helpBtn').addEventListener('click', openSheet);
  document.getElementById('sheetGo').addEventListener('click', closeSheet);
  sheet.addEventListener('click', e => { if (e.target === sheet) closeSheet(); });
  document.addEventListener('keydown', e => { if (e.key === 'Escape') closeSheet(); });

  applyPage();
  render(true);
  renderMission();
  if (window.matchMedia('(max-width: 860px)').matches) openSheet();
})();
