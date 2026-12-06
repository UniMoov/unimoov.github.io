// ==========================================================
// Uni-Moov — démo interactive de l'app (données fictives)
// Tout tourne dans le navigateur : rien n'est envoyé nulle part.
// ==========================================================
(() => {
  const root = document.getElementById('demoApp');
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

  const lang = () => (L[document.documentElement.lang] ? document.documentElement.lang : 'fr');
  const tr = (k, vars) => {
    let s = L[lang()][k] ?? L.fr[k] ?? k;
    if (vars) for (const v in vars) s = s.replace('{' + v + '}', vars[v]);
    return s;
  };
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const money = n => new Intl.NumberFormat(lang(), { style: 'currency', currency: 'EUR' }).format(n);
  const dayDate = (w, d) => new Date(2027, 0, 11 + w * 7 + d);        // semaine du lundi 11 janvier 2027
  const cap = s => s.charAt(0).toUpperCase() + s.slice(1);
  const dayLong = (w, d) => cap(dayDate(w, d).toLocaleDateString(lang(), { weekday: 'long', day: 'numeric', month: 'long' }));
  const dayShort = (w, d) => dayDate(w, d).toLocaleDateString(lang(), { weekday: 'short', day: 'numeric', month: 'short' });
  const hm = m => new Date(2027, 0, 11, Math.floor(m / 60), m % 60).toLocaleTimeString(lang(), { hour: 'numeric', minute: '2-digit' });
  const ico = (id, cls = '') => `<svg class="${cls}" aria-hidden="true"><use href="#${id}"/></svg>`;

  // ---------- Données fictives ----------
  const fresh = () => ({
    screen: 'home', param: null, history: [], week: 0, paused: false,
    roles: { passenger: true, driver: true }, live: 4,
    trips: [
      { id: 't1', w: 0, d: 0, at: 480, dur: 14, dir: 'out', role: 'p', driver: 'Nathan', from: 'Sévrier', status: 'confirmed', price: 1.12, live: true },
      { id: 't2', w: 0, d: 0, at: 1050, dur: 32, dir: 'ret', role: 'd', status: 'pending',
        reqs: [{ n: 'Hugo', rate: '4,8', extra: 2, gain: 0.84, st: 'pending' }, { n: 'Inès', rate: '4,6', extra: 3, gain: 0.68, st: 'pending' }] },
      { id: 't3', w: 0, d: 1, at: 600, dur: 18, dir: 'out', role: 'p', driver: 'Inès', from: 'Cran-Gevrier', status: 'pending', price: 0.96 },
      { id: 't4', w: 0, d: 2, at: 480, dur: 14, dir: 'out', role: 'p', driver: 'Nathan', from: 'Sévrier', status: 'pending', price: 1.12 },
      { id: 't5', w: 0, d: 3, at: 1020, dur: 20, dir: 'ret', role: 'p', driver: 'Hugo', from: 'Seynod', status: 'confirmed', price: 0.88 },
      { id: 't6', w: 1, d: 0, at: 480, dur: 14, dir: 'out', role: 'p', driver: 'Nathan', from: 'Sévrier', status: 'pending', price: 1.12 },
      { id: 't7', w: 1, d: 1, at: 1080, dur: 30, dir: 'ret', role: 'd', status: 'pending',
        reqs: [{ n: 'Chloé', rate: '4,9', extra: 4, gain: 0.92, st: 'pending' }] },
      { id: 't8', w: 1, d: 3, at: 600, dur: 18, dir: 'out', role: 'p', driver: 'Inès', from: 'Cran-Gevrier', status: 'pending', price: 0.96 }
    ],
    convs: [
      { id: 'c1', kind: 'trip', trip: 't1', with: 'Nathan', unread: 2, msgs: [{ who: 'Nathan', k: 'n1' }, { who: 'Nathan', k: 'n2' }], rep: 0 },
      { id: 'c2', kind: 'trip', trip: 't2', with: 'Hugo', unread: 0, msgs: [{ who: 'Hugo', k: 'h1' }], rep: 1 },
      { id: 'c3', kind: 'group', title: "Covoit' IAE", with: 'Hugo', n: 4, unread: 5, msgs: [{ who: 'Inès', k: 'g1' }, { who: 'Hugo', k: 'g2' }], rep: 2 },
      { id: 'c4', kind: 'dm', with: 'Hugo', unread: 0, msgs: [{ who: 'Hugo', k: 'd1' }], rep: 3 },
      { id: 'c5', kind: 'dm', with: 'Inès', unread: 0, msgs: [{ who: 'Inès', k: 'i1' }], rep: 0 }
    ],
    typing: null
  });
  let S = fresh();
  const trip = id => S.trips.find(x => x.id === id);
  const conv = id => S.convs.find(x => x.id === id);

  const driverStatus = t => {
    if (t.reqs.some(r => r.st === 'pending')) return 'pending';
    return t.reqs.some(r => r.st === 'accepted') ? 'confirmed' : 'none';
  };
  const status = t => (t.role === 'd' ? driverStatus(t) : t.status);
  const chip = st => {
    const cls = st === 'confirmed' ? 'chip chip-green' : st === 'refused' || st === 'none' ? 'chip chip-grey' : 'chip';
    return `<span class="${cls}">${st === 'confirmed' ? ico('i-check') : ''}${tr(st)}</span>`;
  };
  const tripTitle = t => `${tr(t.dir)} · ${dayShort(t.w, t.d)}`;

  // ---------- Navigation interne ----------
  const go = (screen, param = null) => { S.history.push([S.screen, S.param]); S.screen = screen; S.param = param; render(true); };
  const back = () => { const p = S.history.pop() || ['home', null]; S.screen = p[0]; S.param = p[1]; render(true); };
  const tab = screen => { S.history = []; S.screen = screen; S.param = null; render(true); };

  let toastTimer;
  const toast = msg => {
    const el = root.querySelector('.dm-toast');
    if (!el) return;
    el.textContent = msg; el.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove('show'), 2200);
  };

  // ---------- Carte schématique ----------
  const map = (stops, h = 150) => {
    const pts = [[210, 30], ...Array.from({ length: stops }, (_, i) => [120 - i * 12 + (i % 2) * 30, 64 + i * 16]), [160, h - 34]];
    const path = pts.map((p, i) => (i ? 'L' : 'M') + p.join(' ')).join(' ');
    const mid = pts.slice(1, -1).map((p, i) =>
      `<circle cx="${p[0]}" cy="${p[1]}" r="8" fill="#fff" stroke="#6C47F0" stroke-width="2"/><text x="${p[0]}" y="${p[1] + 3.5}" font-size="9" font-weight="700" text-anchor="middle" fill="#6C47F0" font-family="Outfit, sans-serif">${i + 1}</text>`).join('');
    return `<div class="map dm-map${animMap ? ' dm-anim' : ''}" style="height:${h}px"><svg viewBox="0 0 280 ${h}" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
      <g stroke="#DCD3FF" stroke-width="10" fill="none"><path d="M-10 30 L300 55"/><path d="M-10 ${h - 45} L300 ${h - 60}"/><path d="M70 -10 L85 ${h + 10}"/><path d="M200 -10 L190 ${h + 10}"/></g>
      <path d="M0 ${h - 15} Q80 ${h - 28} 150 ${h - 18} T280 ${h - 22} V${h} H0z" fill="#E4EEFB"/>
      <path d="${path}" stroke="#6C47F0" stroke-width="4" fill="none" stroke-linecap="round" stroke-linejoin="round" class="dm-route"/>
      <circle cx="${pts[0][0]}" cy="${pts[0][1]}" r="10" fill="#6C47F0"/>${mid}
      <circle cx="${pts.at(-1)[0]}" cy="${pts.at(-1)[1]}" r="10" fill="#6C47F0"/></svg></div>`;
  };

  // ---------- Écrans ----------
  const head = title => `<div class="dm-head"><button type="button" class="dm-back" data-act="back" aria-label="${tr('back')}">${ico('i-back')}</button><span>${esc(title)}</span></div>`;

  function screenHome() {
    const lt = trip('t1');
    const visible = S.trips.filter(t => t.w === S.week && (t.role === 'p' ? S.roles.passenger : S.roles.driver));
    const days = [...new Set(visible.map(t => t.d))].sort();
    const list = days.length ? days.map(d => `<div class="s-day">${dayLong(S.week, d)}</div>` +
      visible.filter(t => t.d === d).sort((a, b) => a.at - b.at).map(t => {
        const st = S.paused && status(t) === 'pending' ? 'paused' : status(t);
        const who = t.role === 'd'
          ? `${tr('youDrive')} · ${t.reqs.filter(r => r.st !== 'declined').map(r => r.n).join(', ') || '—'}`
          : `${tr('withDriver', { n: t.driver })} · ${money(t.price)}`;
        return `<button type="button" class="s-trip dm-trip${st === 'refused' || st === 'none' ? ' dim' : ''}" data-act="trip" data-id="${t.id}">
          <div class="s-row"><span class="t">${ico(t.role === 'd' ? 'i-car-o' : 'i-walk')}${hm(t.at)}</span>${chip(st)}</div>
          <div class="r">${tr(t.dir === 'out' ? 'routeOut' : 'routeRet')}</div>
          <div class="who">${who}</div></button>`;
      }).join('')).join('') : `<p class="dm-empty">${tr('empty')}</p>`;

    return `<div class="dm-scroll">
      <div class="s-row"><span class="s-hello">${tr('hello')}</span>
        <button type="button" class="s-wallet" data-act="tab" data-to="profile">${ico('i-piggy')}${money(12.4)}</button></div>
      <button type="button" class="s-link" data-act="pause">${ico(S.paused ? 'i-play' : 'i-pause')}${tr(S.paused ? 'resume' : 'pause')}</button>
      ${S.paused ? `<div class="dm-banner">${ico('i-pause')}<div><b>${tr('pausedT')}</b><small>${tr('pausedS')}</small></div></div>` : ''}
      ${lt.status === 'confirmed' && S.roles.passenger ? `<button type="button" class="s-live" data-act="trip" data-id="t1">
        <span class="av">N</span>
        <div><b>${tr('liveT', { t: hm(lt.at) })}</b><small>${S.live > 0 ? tr('liveS', { n: 'Nathan', m: S.live }) : tr('liveArr', { n: 'Nathan' })}</small></div>
        ${ico('i-chev', 'chev')}</button>` : ''}
      <button type="button" class="s-card" data-act="go" data-to="rank">
        <span class="sq">${ico('i-chart')}</span>
        <div><b>${tr('rankT')}</b><small>${tr('rankS')}</small></div><span class="rank">3</span></button>
      <div class="s-title">${tr('week')}</div>
      <div class="s-tabs dm-tabs" role="tablist">
        <button type="button" role="tab" aria-selected="${S.week === 0}" data-act="week" data-w="0">${tr('thisweek')}</button>
        <button type="button" role="tab" aria-selected="${S.week === 1}" data-act="week" data-w="1">${tr('nextweek')}</button>
      </div>
      <div class="${S.paused ? 'dm-paused' : ''}">${list}</div>
    </div>`;
  }

  function screenTrip(id) {
    const t = trip(id);
    const st = status(t);
    let body = `<div class="s-row"><span class="s-big">${hm(t.at)}</span>${chip(st)}</div><div class="s-sub">${tr('dur', { m: t.dur })}</div>`;

    if (t.role === 'p') {
      const pick = t.dir === 'out' ? t.at - t.dur : t.at;
      body += `<div class="s-gain">${tr('youPay', { p: money(t.price) })}</div>`;
      const steps = [
        `<div class="step"><span class="dot fill">${ico('i-car')}</span><div><b>${t.driver}</b><small>${t.from} · ${hm(pick - 8)}</small></div></div>`,
        `<div class="step"><span class="dot">1</span><div><b>${tr('you')}</b><small>${tr('home')} · ${hm(t.dir === 'out' ? pick : t.at + t.dur)}</small></div></div>`,
        `<div class="step"><span class="dot fill">${ico('i-cap')}</span><div><b>${tr('campus')}</b><small>${hm(t.dir === 'out' ? t.at : t.at)}</small></div></div>`
      ];
      if (t.dir === 'ret') steps.reverse();
      body += steps.join('');
      if (st === 'pending') {
        body += `<button type="button" class="s-btn" data-act="accept" data-id="${t.id}"${S.paused ? ' disabled' : ''}>${tr('accept')}</button>
                 <button type="button" class="s-btn-link" data-act="refuse" data-id="${t.id}">${tr('refuse')}</button>`;
      } else if (st === 'confirmed') {
        body += `<button type="button" class="s-btn dm-outline" data-act="chat-trip" data-id="${t.id}">${ico('i-msg')}${tr('write', { n: t.driver })}</button>`;
      }
    } else {
      const gain = t.reqs.filter(r => r.st === 'accepted').reduce((a, r) => a + r.gain, 0);
      body += `<div class="s-gain">${tr('youGet', { p: money(gain) })}</div>`;
      body += `<div class="step"><span class="dot fill">${ico('i-cap')}</span><div><b>${tr('campus')}</b><small>${hm(t.at)}</small></div></div>`;
      body += t.reqs.map((r, i) => `<div class="step bordered${r.st === 'declined' ? ' dim' : ''}"><span class="dot soft">${r.n[0]}</span>
        <div><b>${r.n}</b><small>★ ${r.rate} · ${tr('detour', { m: r.extra })} · ${money(r.gain)}</small></div>
        ${r.st === 'pending'
          ? `<span class="dm-yn"><button type="button" class="dm-no" data-act="req" data-id="${t.id}" data-i="${i}" data-v="declined" aria-label="${tr('refuse')} ${r.n}">${ico('i-close')}</button><button type="button" class="dm-yes" data-act="req" data-id="${t.id}" data-i="${i}" data-v="accepted" aria-label="${tr('accept')} ${r.n}">${ico('i-check')}</button></span>`
          : `<span class="chip s-mini${r.st === 'accepted' ? ' chip-green' : ' chip-grey'}">${tr(r.st)}</span>`}</div>`).join('');
      body += `<div class="step"><span class="dot fill">${ico('i-car')}</span><div><b>${tr('you')}</b><small>${tr('home')} · ${hm(t.at + t.dur)}</small></div></div>`;
      if (t.id === 't2' && st === 'confirmed') body += `<button type="button" class="s-btn dm-outline" data-act="chat" data-id="c2">${ico('i-msg')}${tr('groupChat')}</button>`;
    }
    const stops = t.role === 'p' ? 1 : t.reqs.filter(r => r.st !== 'declined').length;
    return `${head(tripTitle(t))}<div class="dm-scroll dm-under-head">${map(stops)}<div class="trip-body">${body}</div></div>`;
  }

  function convTitle(c) {
    if (c.kind === 'trip') return tripTitle(trip(c.trip));
    if (c.kind === 'group') return c.title;
    return c.with;
  }
  function lastLine(c) {
    if (S.typing === c.id) return `<i>${tr('typing', { n: c.with })}</i>`;
    const m = c.msgs.at(-1);
    const txt = m.k ? tr(m.k) : esc(m.txt);
    return m.who ? (c.kind === 'dm' ? txt : `${m.who} : ${txt}`) : `${tr('you')} : ${txt}`;
  }

  function screenMessages() {
    const item = c => `<button type="button" class="item" data-act="chat" data-id="${c.id}">
      <span class="av">${c.kind === 'trip' ? ico('i-car-o') : c.kind === 'group' ? ico('i-users') : c.with[0]}</span>
      <div><b>${esc(convTitle(c))}</b><small>${c.kind === 'group' && !c.msgs.length ? tr('members', { n: c.n }) : lastLine(c)}</small></div>
      ${c.unread ? `<span class="badge">${c.unread}</span>` : ''}</button>`;
    const sec = (kind, label) => {
      const cs = S.convs.filter(c => c.kind === kind);
      return cs.length ? `<div class="msg-sub">${tr(label)}</div>${cs.map(item).join('')}` : '';
    };
    return `<div class="dm-scroll msg-list"><div class="s-row"><span class="s-hello">${tr('tMsg')}</span><span class="s-wallet">${ico('i-plus')}</span></div>
      ${sec('trip', 'secTrips')}${sec('group', 'secGroups')}${sec('dm', 'secDm')}</div>`;
  }

  function screenChat(id) {
    const c = conv(id);
    c.unread = 0;
    const bubbles = c.msgs.map(m => {
      const txt = m.k ? tr(m.k) : esc(m.txt);
      return m.who
        ? `<div class="dm-bub them">${c.kind !== 'dm' ? `<small>${m.who}</small>` : ''}${txt}</div>`
        : `<div class="dm-bub me">${txt}</div>`;
    }).join('') + (S.typing === id ? `<div class="dm-bub them dm-dots" aria-label="${tr('typing', { n: c.with })}"><span></span><span></span><span></span></div>` : '');
    return `${head(convTitle(c))}
      <div class="dm-scroll dm-under-head dm-chat" data-chat>${bubbles}</div>
      <div class="dm-quick">${['q1', 'q2', 'q3'].map(q => `<button type="button" data-act="quick" data-q="${q}">${tr(q)}</button>`).join('')}</div>
      <form class="dm-compose" data-chat-form="${id}">
        <input type="text" maxlength="200" autocomplete="off" placeholder="${tr('typeMsg')}" aria-label="${tr('typeMsg')}">
        <button type="submit" aria-label="${tr('send')}">${ico('i-arrow')}</button>
      </form>`;
  }

  function screenProfile() {
    const sw = (act, on, label, sub) => `<button type="button" class="dm-set" data-act="${act}" role="switch" aria-checked="${on}">
      <div><b>${label}</b>${sub ? `<small>${sub}</small>` : ''}</div><span class="dm-switch${on ? ' on' : ''}"></span></button>`;
    return `<div class="dm-scroll">
      <div class="dm-prof"><span class="dm-avatar">L</span><div><b>Léa Martin</b><small>${tr('school')}</small><small class="dm-rate">${tr('rating')}</small></div></div>
      <div class="dm-stats">
        <div><b>23</b><small>${tr('stTrips')}</small></div>
        <div><b>41</b><small>${tr('stCo2')}</small></div>
        <div><b>${money(12.4)}</b><small>${tr('stWallet')}</small></div>
      </div>
      <div class="msg-sub">${tr('roles')}</div>
      <div class="dm-group">${sw('role-p', S.roles.passenger, tr('passenger'))}${sw('role-d', S.roles.driver, tr('driver'))}</div>
      <div class="dm-group">${sw('pause', S.paused, tr('pauseMode'), tr('pauseSub'))}</div>
      <div class="msg-sub">${tr('address')}</div>
      <div class="dm-group"><div class="dm-set"><div><b>Rue de la Paix, Annecy</b><small>${ico('i-shield')}${tr('addrSub')}</small></div></div></div>
      <button type="button" class="s-btn-link dm-reset" data-act="reset">${tr('reset')}</button>
    </div>`;
  }

  function screenRank() {
    const rows = [['Nathan', 31], ['Inès', 27], [tr('you'), 23, true], ['Hugo', 19], ['Chloé', 16], ['Malo', 12], ['Sarah', 9]];
    return `${head(tr('rankTitle'))}<div class="dm-scroll dm-under-head">
      <p class="s-sub" style="margin-bottom:8px">${tr('rankSub')}</p>
      ${rows.map(([n, c, me], i) => `<div class="dm-rankrow${me ? ' me' : ''}"><span class="pos">${i + 1}</span><span class="av">${n[0]}</span><b>${n}</b><small>${tr('nTrips', { n: c })}</small></div>`).join('')}
    </div>`;
  }

  // ---------- Rendu ----------
  let animMap = false;
  function render(resetScroll) {
    animMap = !!resetScroll;
    const prev = root.querySelector('.dm-scroll');
    const keep = !resetScroll && prev ? prev.scrollTop : 0;
    const draft = root.querySelector('.dm-compose input')?.value || '';
    const hadFocus = document.activeElement && document.activeElement.closest('.dm-compose');
    let html;
    switch (S.screen) {
      case 'trip': html = screenTrip(S.param); break;
      case 'messages': html = screenMessages(); break;
      case 'chat': html = screenChat(S.param); break;
      case 'profile': html = screenProfile(); break;
      case 'rank': html = screenRank(); break;
      default: html = screenHome();
    }
    const unread = S.convs.reduce((a, c) => a + c.unread, 0);
    const active = S.screen === 'chat' || S.screen === 'messages' ? 'messages' : S.screen === 'profile' ? 'profile' : 'home';
    const tabbar = S.screen === 'chat' ? '' : `<nav class="s-tabbar dm-tabbar">
      <button type="button" data-act="tab" data-to="messages" class="${active === 'messages' ? 'on' : ''}">${ico('i-msg')}<span>${tr('tMsg')}</span>${unread ? `<i class="dm-dot">${unread}</i>` : ''}</button>
      <button type="button" data-act="tab" data-to="home" class="${active === 'home' ? 'on' : ''}">${ico('i-car-o')}<span>${tr('tHome')}</span></button>
      <button type="button" data-act="tab" data-to="profile" class="${active === 'profile' ? 'on' : ''}">${ico('i-user')}<span>${tr('tProfile')}</span></button>
    </nav>`;
    root.innerHTML = html + tabbar + '<div class="dm-toast" role="status" aria-live="polite"></div>';
    const sc = root.querySelector('.dm-scroll');
    if (sc) sc.scrollTop = S.screen === 'chat' ? sc.scrollHeight : keep;
    const inp = root.querySelector('.dm-compose input');
    if (inp) { inp.value = draft; if (hadFocus) inp.focus(); }
  }

  // ---------- Messages ----------
  function send(id, text) {
    const c = conv(id);
    text = text.trim();
    if (!text) return;
    c.msgs.push({ txt: text });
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
      case 'pause': S.paused = !S.paused; render(); toast(tr(S.paused ? 'tPaused' : 'tResumed')); break;
      case 'role-p': S.roles.passenger = !S.roles.passenger; render(); break;
      case 'role-d': S.roles.driver = !S.roles.driver; render(); break;
      case 'accept': trip(id).status = 'confirmed'; render(); toast(tr('tConfirmed')); break;
      case 'refuse': trip(id).status = 'refused'; render(); toast(tr('tRefused')); break;
      case 'req': {
        const t = trip(id);
        t.reqs[+b.dataset.i].st = b.dataset.v;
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
      case 'reset': S = fresh(); render(true); toast(tr('tReset')); break;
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

  // Le conducteur se rapproche (minuterie fictive)
  setInterval(() => {
    if (S.live > 0) { S.live--; if (S.screen === 'home') render(); }
  }, 12000);

  document.getElementById('langSelect')?.addEventListener('change', () => render());
  render(true);
})();
