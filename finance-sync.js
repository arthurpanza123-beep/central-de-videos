// Only ciphertext is distributed by Pages. A device key never travels in a URL.
window.FinanceSync = (() => {
  const device = "panza.finance.key.v1";
  const cache = "panza.finance.cache.v1";
  const bytes = s => Uint8Array.from(atob(s), c => c.charCodeAt(0));
  const fields = new Set(["salary","youtube","otherIncome","extraIncome","nando","duda","gabriel","luiz","chatgpt","otherExpenses"]);
  async function open(secret, envelope) {
    if (!/^[A-Za-z0-9+/]{43}=$/.test(secret) || envelope.version !== 1) throw Error("format");
    const key = await crypto.subtle.importKey("raw",bytes(secret),"AES-GCM",false,["decrypt"]);
    const raw = await crypto.subtle.decrypt({
      name:"AES-GCM", iv:bytes(envelope.iv),
      additionalData:new TextEncoder().encode("central.finance.v1")
    },key,bytes(envelope.data));
    const record = JSON.parse(new TextDecoder().decode(raw));
    if (!Number.isSafeInteger(record.revision) || record.revision < 1 || !Object.keys(record.months).length) throw Error("revision");
    for (const [date, values] of Object.entries(record.months)) {
      if (!/^\d{4}-(0[1-9]|1[0-2])$/.test(date) || !Object.keys(values).length) throw Error("month");
      for (const [name,value] of Object.entries(values)) {
        if (!fields.has(name) || !Number.isSafeInteger(value) || value<0) throw Error("value");
      }
    }
    return record;
  }
  async function download() {
    const response = await fetch("./finance.enc.json", {cache:"no-store",credentials:"omit",signal:AbortSignal.timeout(15000)});
    if (!response.ok) throw Error("network");
    return response.json();
  }
  function enabled() {
    try { return !!localStorage.getItem(device); } catch { return false; }
  }
  async function activate(file) {
    if (!file || file.size>200) throw Error("file");
    const secret = (await file.text()).trim();
    const envelope = await download();
    await open(secret,envelope);
    localStorage.setItem(device,secret);
    localStorage.setItem(cache,JSON.stringify(envelope));
  }
  function disconnect() {
    localStorage.removeItem(device);
    localStorage.removeItem(cache);
  }
  function subscribe(update) {
    let closed=false, busy=false, latest=0, last=null;
    const key=localStorage.getItem(device);
    const active=()=>!closed && localStorage.getItem(device)===key;
    async function refresh() {
      if (closed || busy || document.hidden) return;
      busy=true;
      try {
        if (!last) {
          try {
            const saved=await open(key,JSON.parse(localStorage.getItem(cache)));
            if (!active()) return;
            latest=saved.revision;
            last=saved.months;
            update(last,"Verificando atualizações…");
          } catch { /* No usable cache. */ }
        }
        const envelope=await download();
        const record=await open(key,envelope);
        if (!active()) return;
        if (record.revision<latest) throw Error("old");
        if (record.revision>latest) {
          latest=record.revision;
          last=record.months;
          try {localStorage.setItem(cache,JSON.stringify(envelope));} catch {}
        }
        update(last,"Financeiro atualizado");
      } catch {
        if (active()) update(last,last?"Sem atualização · última cópia salva":"Falha na sincronização · dados locais");
      } finally {busy=false;}
    }
    refresh();
    const timer=setInterval(refresh,60000);
    window.addEventListener("focus",refresh);
    window.addEventListener("online",refresh);
    document.addEventListener("visibilitychange",refresh);
    return ()=>{
      closed=true;
      clearInterval(timer);
      window.removeEventListener("focus",refresh);
      window.removeEventListener("online",refresh);
      document.removeEventListener("visibilitychange",refresh);
    };
  }
  function watch(fn) {
    const listener=e=>{if(e.key===device || e.key===null)fn(enabled());};
    window.addEventListener("storage",listener);
    return ()=>window.removeEventListener("storage",listener);
  }
  return {activate,enabled,subscribe,disconnect,watch};
})();
