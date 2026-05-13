import { a3 as attr_class, a4 as clsx, e as escape_html, a as attr, a2 as ensure_array_like, a5 as stringify } from "../../../chunks/index.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let input = "";
    let ultimosEscaneos = [];
    let horaActual = "";
    let fechaActual = "";
    let estadoRed = "checking";
    let mqttEstado = "unknown";
    let escaneosPendientes = 0;
    const API_URL = "http://localhost:3000/api";
    function actualizarReloj() {
      const ahora = /* @__PURE__ */ new Date();
      horaActual = ahora.toLocaleTimeString("es-MX", { hour12: false });
      fechaActual = ahora.toLocaleDateString("es-MX", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
      });
    }
    async function verificarEstadoRed() {
      try {
        const response = await fetch(`${API_URL}/health`);
        if (response.ok) {
          estadoRed = "online";
          try {
            const mqttRes = await fetch(`${API_URL}/mqtt/status`);
            if (mqttRes.ok) {
              const mqttData = await mqttRes.json();
              mqttEstado = mqttData.mqtt === "connected" ? "connected" : "disconnected";
            } else {
              mqttEstado = "disconnected";
            }
          } catch (mqttError) {
            console.log("MQTT no disponible");
            mqttEstado = "disconnected";
          }
        } else {
          estadoRed = "offline";
          mqttEstado = "disconnected";
        }
      } catch (error) {
        estadoRed = "offline";
        mqttEstado = "disconnected";
      }
      try {
        const response = await fetch(`${API_URL}/pending`);
        if (response.ok) {
          const data = await response.json();
          escaneosPendientes = data.count;
        }
      } catch (error) {
      }
    }
    function asegurarEnfoque() {
    }
    actualizarReloj();
    verificarEstadoRed();
    setInterval(actualizarReloj, 1e3);
    setInterval(verificarEstadoRed, 3e4);
    setInterval(asegurarEnfoque, 500);
    $$renderer2.push(`<div class="h-screen w-screen flex flex-col bg-[#0f172a] text-white font-sans overflow-hidden svelte-se8t2l"><header class="h-20 flex items-center justify-between px-10 bg-gradient-to-r from-[#1e293b] to-[#0f172a] shadow-lg svelte-se8t2l"><div class="flex items-center gap-8 svelte-se8t2l"><div class="flex items-center gap-2 svelte-se8t2l"><div class="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-900/20 svelte-se8t2l"><svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round" class="svelte-se8t2l"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10" class="svelte-se8t2l"></path></svg></div> <span class="text-3xl font-black tracking-tighter italic svelte-se8t2l">PITSA</span></div> <div class="flex items-center gap-6 text-sm font-medium svelte-se8t2l"><div class="flex items-center gap-2 svelte-se8t2l"><div${attr_class(
      `w-2 h-2 rounded-full ${stringify(
        // ==================== LIMPIEZA ====================
        estadoRed === "online" ? "bg-green-500 shadow-[0_0_8px_#22c55e]" : "bg-red-500 animate-pulse"
      )}`,
      "svelte-se8t2l"
    )}></div> <span${attr_class(clsx(estadoRed === "online" ? "text-green-500" : "text-red-500"), "svelte-se8t2l")}>${escape_html(estadoRed === "online" ? "SISTEMA ONLINE" : "SISTEMA OFFLINE")}</span></div> <div class="flex items-center gap-2 text-gray-400 svelte-se8t2l"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svelte-se8t2l"><path d="M5 12h14" class="svelte-se8t2l"></path><path d="m12 5 7 7-7 7" class="svelte-se8t2l"></path></svg> <span class="text-[10px] uppercase tracking-widest font-bold svelte-se8t2l">MQTT Gateway</span> <span class="bg-gray-800 text-gray-300 px-2 py-0.5 rounded text-[10px] border border-white/5 svelte-se8t2l">${escape_html(mqttEstado === "connected" ? "Activo" : "Inactivo")}</span></div> `);
    if (escaneosPendientes > 0) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<div class="flex items-center gap-2 bg-amber-500/10 text-amber-500 px-3 py-1 rounded-md border border-amber-500/20 svelte-se8t2l"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="svelte-se8t2l"><path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2" class="svelte-se8t2l"></path><path d="M12 11h4" class="svelte-se8t2l"></path><path d="M12 16h4" class="svelte-se8t2l"></path><path d="M8 11h.01" class="svelte-se8t2l"></path><path d="M8 16h.01" class="svelte-se8t2l"></path><rect x="8" y="2" width="8" height="4" rx="1" ry="1" class="svelte-se8t2l"></rect></svg> <span class="text-xs font-bold svelte-se8t2l">${escape_html(escaneosPendientes)} Pendientes</span></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div></div> <div class="flex items-center gap-10 svelte-se8t2l"><button class="hidden bg-white/5 hover:bg-white/10 border border-white/10 px-4 py-2 rounded-xl flex items-center gap-2 text-xs font-bold transition-all uppercase tracking-wider svelte-se8t2l"><svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svelte-se8t2l"><rect width="18" height="11" x="3" y="11" rx="2" ry="2" class="svelte-se8t2l"></rect><path d="M7 11V7a5 5 0 0 1 10 0v4" class="svelte-se8t2l"></path></svg> Panel Control</button> <div class="text-right border-l border-gray-800 pl-8 svelte-se8t2l"><div class="text-3xl font-bold font-mono tracking-tight text-blue-100 svelte-se8t2l">${escape_html(horaActual)}</div> <div class="text-[10px] text-gray-500 uppercase tracking-widest svelte-se8t2l">${escape_html(fechaActual)}</div></div></div></header> <main class="flex flex-1 overflow-hidden svelte-se8t2l"><section class="flex-[1.5] flex flex-col items-center justify-center relative bg-[#f8fafc] svelte-se8t2l"><div class="max-w-xl w-full text-center px-10 svelte-se8t2l">`);
    {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<h1 class="text-5xl font-extrabold text-[#1e293b] mb-4 tracking-tight svelte-se8t2l">Registro de Acceso</h1> <p class="text-[#64748b] text-lg mb-12 svelte-se8t2l">Presente su identificación frente al lector de código de barras</p> <div class="flex flex-col items-center svelte-se8t2l"><div class="w-48 h-48 bg-white rounded-3xl flex flex-col items-center justify-center mb-8 shadow-2xl border border-gray-100 relative overflow-hidden group svelte-se8t2l"><div class="absolute inset-0 bg-blue-50 opacity-0 group-hover:opacity-100 transition-opacity svelte-se8t2l"></div> <svg class="relative z-10 text-blue-600 svelte-se8t2l" xmlns="http://www.w3.org/2000/svg" width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5" class="svelte-se8t2l"></path><path d="M10 13a4 4 0 1 0 0-8 4 4 0 0 0 0 8Z" class="svelte-se8t2l"></path><path d="M18 16.1A5 5 0 0 1 18 20" class="svelte-se8t2l"></path><path d="M22 15a5 5 0 0 1 0 5" class="svelte-se8t2l"></path><path d="M6 15h8" class="svelte-se8t2l"></path><path d="M6 19h5" class="svelte-se8t2l"></path></svg></div> <div class="bg-blue-600 text-white font-black px-8 py-3 rounded-full mb-3 text-sm tracking-widest uppercase shadow-lg shadow-blue-200 svelte-se8t2l">Esperando Lectura</div> <p class="text-blue-400/60 text-xs font-mono animate-pulse uppercase tracking-tighter italic svelte-se8t2l">Scanner Active &amp; Ready</p></div>`);
    }
    $$renderer2.push(`<!--]--></div> <div class="absolute bottom-10 left-10 right-10 flex justify-center svelte-se8t2l"><div class="relative w-full max-w-2xl group svelte-se8t2l"><div class="absolute left-5 top-1/2 -translate-y-1/2 opacity-30 group-focus-within:text-blue-600 group-focus-within:opacity-100 transition-all svelte-se8t2l"><svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svelte-se8t2l"><rect width="20" height="16" x="2" y="4" rx="2" class="svelte-se8t2l"></rect><path d="M7 8h.01" class="svelte-se8t2l"></path><path d="M12 8h.01" class="svelte-se8t2l"></path><path d="M17 8h.01" class="svelte-se8t2l"></path><path d="M7 12h.01" class="svelte-se8t2l"></path><path d="M12 12h.01" class="svelte-se8t2l"></path><path d="M17 12h.01" class="svelte-se8t2l"></path><path d="M7 16h10" class="svelte-se8t2l"></path></svg></div> <input${attr("value", input)} type="text" class="w-full bg-white border border-gray-200 py-5 pl-14 pr-6 rounded-2xl text-gray-800 text-lg shadow-2xl focus:outline-none focus:ring-4 focus:ring-blue-500/10 focus:border-blue-500 transition-all placeholder:text-gray-300 font-medium svelte-se8t2l" placeholder="Entrada manual de código..." autocomplete="off"/></div></div></section> <aside class="flex-1 bg-[#1e293b] p-8 flex flex-col border-l border-white/5 svelte-se8t2l"><h2 class="text-xs font-black text-gray-500 mb-8 flex items-center gap-2 uppercase tracking-[0.2em] svelte-se8t2l"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" class="svelte-se8t2l"><path d="M12 20v-6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2Z" class="svelte-se8t2l"></path><path d="M18 20v-6a2 2 0 0 0-2-2h-6" class="svelte-se8t2l"></path><path d="M22 20v-6a2 2 0 0 0-2-2h-6" class="svelte-se8t2l"></path><circle cx="12" cy="5" r="3" class="svelte-se8t2l"></circle></svg> Historial Reciente</h2> <div class="flex-1 overflow-y-auto space-y-3 pr-2 custom-scrollbar svelte-se8t2l">`);
    if (ultimosEscaneos.length === 0) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<div class="h-full flex flex-col items-center justify-center opacity-20 italic svelte-se8t2l"><svg class="mb-4 svelte-se8t2l" xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1"><path d="M8 2v4" class="svelte-se8t2l"></path><path d="M16 2v4" class="svelte-se8t2l"></path><rect width="18" height="18" x="3" y="4" rx="2" class="svelte-se8t2l"></rect><path d="M3 10h18" class="svelte-se8t2l"></path><path d="m9 16 2 2 4-4" class="svelte-se8t2l"></path></svg> <p class="text-xs font-bold uppercase tracking-widest svelte-se8t2l">Sin registros</p></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like(ultimosEscaneos);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let escaneo = each_array[$$index];
        $$renderer2.push(`<div class="bg-[#2a3a4f]/50 p-4 rounded-xl flex items-center gap-4 border border-white/5 hover:bg-[#2a3a4f] transition-all group svelte-se8t2l"><div class="w-10 h-10 rounded-lg bg-blue-500/10 flex items-center justify-center font-black text-blue-400 border border-blue-500/20 shrink-0 text-xs svelte-se8t2l">${escape_html(escaneo.nombre.split(" ").map((n) => n[0]).join("").substring(0, 2).toUpperCase())}</div> <div class="flex-1 min-w-0 svelte-se8t2l"><p class="font-bold text-gray-100 truncate text-sm uppercase tracking-tight svelte-se8t2l">${escape_html(escaneo.nombre)}</p> <div class="flex items-center gap-2 text-[9px] text-gray-500 mt-1 uppercase tracking-widest font-bold svelte-se8t2l"><span class="flex items-center gap-1 svelte-se8t2l"><svg xmlns="http://www.w3.org/2000/svg" width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" class="svelte-se8t2l"><rect width="18" height="18" x="3" y="4" rx="2" ry="2" class="svelte-se8t2l"></rect><line x1="16" x2="16" y1="2" y2="6" class="svelte-se8t2l"></line><line x1="8" x2="8" y1="2" y2="6" class="svelte-se8t2l"></line><line x1="3" x2="21" y1="10" y2="10" class="svelte-se8t2l"></line></svg> ${escape_html(escaneo.fecha)}</span></div></div> <div class="text-blue-400 font-mono text-xs font-black bg-blue-500/5 px-2 py-1 rounded border border-blue-500/10 svelte-se8t2l">${escape_html(escaneo.hora)}</div></div>`);
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]--></div></aside></main> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--></div>`);
  });
}
export {
  _page as default
};
