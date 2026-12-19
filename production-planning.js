(() => {
  const postingTime = "18:45";
  const goals = {panza:3, falso9:1, total:4, fourWeeks:16};
  const team = [
    {name:"Nando", tone:"blue", edition:2, intro:0},
    {name:"Duda", tone:"lilac", edition:1, intro:1},
    {name:"IA", tone:"mint", edition:1, intro:2},
    {name:"Luiz", tone:"sand", edition:0, intro:1}
  ];
  const falso9CollabRows = [
    {id:"Intro:Duda", task:"Intro", editor:"Duda", role:"intro", status:"pending", standard:true},
    {id:"Decupagem inicial (0–4 min):Duda", task:"Decupagem inicial (0–4 min)", editor:"Duda", role:"edition", share:33, status:"pending", standard:true},
    {id:"Decupagem intermediária (4–8 min):Nando", task:"Decupagem intermediária (4–8 min)", editor:"Nando", role:"edition", share:33, status:"pending", standard:true},
    {id:"Decupagem final (8–12 min):IA", task:"Decupagem final (8–12 min)", editor:"IA", role:"edition", share:34, status:"pending", standard:true}
  ];
  // Edição do especial do Juninho vs Vitor (26/12): Nando + Duda na decupagem, Luiz na intro.
  const falso9NandoDudaRows = [
    {id:"Edição do especial:Nando", task:"Edição do especial", editor:"Nando", role:"edition", share:50, status:"pending", standard:true},
    {id:"Edição do especial:Duda", task:"Edição do especial", editor:"Duda", role:"edition", share:50, status:"pending", standard:true},
    {id:"Intro:Luiz", task:"Intro", editor:"Luiz", role:"intro", status:"pending", standard:true}
  ];
  const profiles = {
    "panza-01": {label:"PANZA 01", kind:"panza", editor:"Nando", intro:"IA", narration:"8 a 9 min"},
    "panza-02": {label:"PANZA 02", kind:"panza", editor:"Nando", intro:"Duda", narration:"8 a 9 min"},
    "panza-03": {label:"PANZA 03", kind:"panza", editor:"IA", intro:"Duda"},
    "falso-9": {label:"FALSO 9", kind:"falso9", editor:"IA", intro:"Luiz", narration:"10 a 13 min"},
    "falso-9-collab": {label:"FALSO 9 · Collab", kind:"falso9", editor:"Duda", intro:"Duda", narration:"12 min (6 min Panza + 6 min Jota)", rows:falso9CollabRows},
    "falso-9-nando-duda": {label:"FALSO 9 · Nando + Duda", kind:"falso9", editor:"Nando", intro:"Luiz", narration:"Edição do especial", rows:falso9NandoDudaRows}
  };
  const projects = [
    {key:"especial-banheiristas", week:"2026-12-14", title:"Especial Banheiristas — 10 Milhões", initials:"10", tone:"mint", deliveryDate:"2026-12-14"},
    {key:"vozinha", week:"2026-12-14", title:"Reversão vs Vozinha", initials:"VO", tone:"lilac", profile:"panza-03"},
    {key:"nivel-profissional", week:"2026-12-14", title:"Banheiristas — Nível Profissional", initials:"NP", tone:"blue", profile:"panza-02", previous:["Edição · 50% cada:Nando", "Edição · 50% cada:Tales"]},
    {key:"collab-falso-9", week:"2026-12-14", title:"Caio vs Vitor — Collab F9", initials:"F9", tone:"mint", profile:"falso-9", previous:["Edição · 50% cada:Nando", "Edição · 50% cada:Tales"]},
    {key:"pizza", week:"2026-12-21", title:"Banheiristas — Desafio da Pizza", initials:"PI", tone:"blue", profile:"panza-01", series:"Revivendo os Vídeos"},
    {key:"juninho-neymar", week:"2026-12-21", title:"Juninho vs Neymar", initials:"JN", tone:"blue", profile:"panza-02", previous:["Edição completa:Tales"], series:"Revivendo os Vídeos"},
    {key:"juninho-vitor-f9", week:"2026-12-21", title:"Juninho Manella vs Vitor Lo — Collab F9", initials:"F9", tone:"mint", profile:"falso-9-nando-duda", previous:["Edição · 60%:Nando", "Edição · 40%:Tales"], note:"Panza defende Vitor e João defende Juninho.", series:"Collab João"}
  ];
  const backlog = [
    {key:"loud-banheiristas-f9", title:"LOUD vs Banheiristas", profile:"falso-9-collab", series:"Collab João"},
    {key:"goleiro-ze-wilson-f9", title:"Goleiro Zé vs Wilson", profile:"falso-9-collab", series:"Collab João"},
    {key:"historia-wilson", title:"A História do Wilson", profile:"panza-03", series:"A História Completa"},
    {key:"impostor-boca-09", title:"Impostor com Boca de 09", profile:"panza-01", series:"Revivendo os Vídeos"},
    {key:"youtubers-ganham-mais", title:"YouTubers que Ganham Mais que Profissionais", profile:"panza-02", series:"Tirando a Prova"},
    {key:"historia-caio-lo", title:"A História do Caio Lo", profile:"panza-02", series:"A História Completa"},
    {key:"bomba-vs-classe", title:"Bomba vs Classe", profile:"panza-02", series:"Tirando a Prova"},
    {key:"historia-vini-viner", title:"A História do Vini Viner", profile:"panza-02", series:"A História Completa"},
    {key:"historia-vitor-lo", title:"A História do Vitor Lo", profile:"panza-02", series:"A História Completa"},
    {key:"historia-capita", title:"A História do Capita", profile:"panza-02", series:"A História Completa"},
    {key:"historia-julio-cocielo", title:"A História de Júlio Cocielo", profile:"panza-02", series:"A História Completa"},
    {key:"chatgpt-banheiristas", title:"O Dia em que o ChatGPT Comandou os Banheiristas", profile:"panza-02", series:"Revivendo os Vídeos"},
    {key:"vosso-canal-bfc", title:"Vosso Canal vs Banheiristas FC", profile:"falso-9-collab", series:"Collab João"}
  ];
  const pending = {key:"panza-pendente-2026-12-21", week:"2026-12-21", title:"Documentário PANZA a definir", initials:"+", tone:"neutral", profile:"panza-03"};
  const projectByKey = new Map([...projects, ...backlog, pending].map(project => [project.key,project]));
  const currencies = [
    ["nando", "Nando por semana"], ["duda", "Duda por semana"],
    ["gabriel", "IA por semana"], ["luiz", "Luiz por semana"]
  ];

  const dayNumber = key => Date.parse(key + "T12:00:00Z") / 86400000;

  function templateFor(video) {
    const direct = projectByKey.get(video?.planKey);
    if (direct) return direct;
    const titles = (video?.titles || []).map(title => (title || "").trim().toLowerCase()).filter(Boolean);
    return [...projects, ...backlog, pending].find(project =>
      titles.includes((project.title || "").trim().toLowerCase()));
  }

  function profileFor(video) {
    const template = templateFor(video);
    return profiles[video?.productionProfile || template?.profile];
  }

  function kindFor(video) {
    return profileFor(video)?.kind || (video?.isCollabF9 ? "falso9" : "panza");
  }

  function profileRows(profile) {
    if (!profile) return [];
    if (profile.rows) return profile.rows.map(row => ({...row}));
    const task = profile.kind === "falso9" ? "Edição do especial" : "Edição completa";
    return [
      {id:task + ":" + profile.editor, task, editor:profile.editor, role:"edition", share:100, status:"pending", standard:true},
      {id:"Intro:" + profile.intro, task:"Intro", editor:profile.intro, role:"intro", status:"pending", standard:true}
    ];
  }

  // Especial Banheiristas — 10 Milhões: edição dividida entre Nando, Duda e IA.
  const specialRows = [
    {id:"Edição do especial:Nando", task:"Edição do especial", editor:"Nando", role:"edition", share:33, status:"pending", standard:true},
    {id:"Edição do especial:Duda", task:"Edição do especial", editor:"Duda", role:"edition", share:33, status:"pending", standard:true},
    {id:"Edição do especial:IA", task:"Edição do especial", editor:"IA", role:"edition", share:34, status:"pending", standard:true}
  ];
  function standardRows(video) {
    if (video?.planKey === "especial-banheiristas") return specialRows;
    return profileRows(profileFor(video));
  }

  function historicalRows(video) {
    const previous = projectByKey.get(video.planKey)?.previous || [];
    const current = new Set(standardRows(video).map(item => item.id));
    return Object.values(video.deliveryReviews || {}).filter(item =>
      previous.includes(item.id) || formerEditor(item.editor) || item.archived || (item.standard && !current.has(item.id)));
  }

  function deliveryRows(video) {
    const historical = new Set(historicalRows(video).map(item => item.id));
    const rows = new Map(standardRows(video).map(item => [item.id,item]));
    Object.values(video.deliveryReviews || {}).forEach(item => {
      if (!historical.has(item.id)) rows.set(item.id, {...rows.get(item.id), ...item});
    });
    return [...rows.values()];
  }

  function roleFor(row) {
    return row.role || (/\bintro\b/i.test(row.task) ? "intro" : /edição/i.test(row.task) ? "edition" : "other");
  }

  function editionShare(row) {
    return (row.share ?? Number(row.task?.match(/(\d+)%/)?.[1] || 100)) / 100;
  }

  function formerEditor(name) {
    return /^tal{1,2}es$/i.test(name?.trim() || "");
  }

  function assignmentIssue(video, rows, candidate) {
    if (formerEditor(candidate.editor)) return "Tales não faz mais parte da equipe ativa.";
    const others = rows.filter(row => row.id !== candidate.id);
    const role = roleFor(candidate);
    if (candidate.editor === "Duda" && ["edition","intro"].includes(role) &&
      others.some(row => row.editor === "Duda" && roleFor(row) === (role === "edition" ? "intro" : "edition"))) {
      return "Duda não pode fazer a intro de um vídeo que também edita.";
    }
    if (role === "intro" && candidate.editor === "Luiz" && kindFor(video) !== "falso9") return "Luiz faz intros dos especiais FALSO 9.";
    if (role === "edition" && others.filter(row => roleFor(row) === "edition")
      .reduce((sum,row) => sum + editionShare(row),editionShare(candidate)) > 1.00001) {
      return "As partes da edição somam mais de 100%. Ajuste a divisão.";
    }
    return "";
  }

  function counts(videos) {
    const falso9 = videos.filter(video => kindFor(video) === "falso9").length;
    return {panza:videos.length-falso9, falso9, total:videos.length};
  }

  function alternatingDays(days, anchor, dayKey) {
    const origin = dayNumber(anchor || dayKey(days[0]));
    return days.map(dayKey).filter(key => Math.abs(dayNumber(key) - origin) % 2 === 0);
  }

  function fourthPostingDay(days, dates, preferred, today) {
    if (dates.filter(date => date >= days[0] && date <= days.at(-1)).length !== goals.total - 1) return "";
    const available = days.filter(date => date >= today && !dates.includes(date));
    const distance = date => Math.min(...dates.map(other => Math.abs(dayNumber(date) - dayNumber(other))));
    return available.sort((a,b) => Number(preferred.includes(b)) - Number(preferred.includes(a)) ||
      distance(b) - distance(a) || b.localeCompare(a))[0] || "";
  }

  function finance(input) {
    const amount = key => input[key] === "" || input[key] == null ? null : Number(input[key]);
    const panzaRates = ["nando","duda","renan"].map(amount);
    const panza = panzaRates.includes(null) ? null : panzaRates.reduce((total,value) => total + value,0);
    const gabriel = amount("gabriel");
    const luiz = amount("luiz");
    const falso9 = gabriel == null ? null : gabriel + (luiz ?? 0);
    const weekly = panza == null || falso9 == null ? null : panza + falso9;
    const previous = amount("previous");
    const rpm = amount("rpm");
    return {weekly, fourWeeks:weekly == null ? null : weekly * 4, averagePanza:panza == null ? null : panza / 3,
      averageFalso9:falso9, previous, missingLuiz:luiz == null, difference:weekly == null || previous == null ? null : weekly - previous,
      views:weekly != null && rpm > 0 ? Math.ceil(weekly * 1000 / rpm) : null};
  }

  globalThis.ProductionPlanning = {postingTime, goals, team, profiles, projects, backlog, pending, projectByKey,
    currencies, profileFor, kindFor, profileRows, historicalRows, deliveryRows, roleFor, editionShare, assignmentIssue, counts,
    alternatingDays, fourthPostingDay, finance};
})();
