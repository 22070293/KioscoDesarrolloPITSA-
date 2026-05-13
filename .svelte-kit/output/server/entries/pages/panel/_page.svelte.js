import { a3 as attr_class, a as attr, e as escape_html, a2 as ensure_array_like, a4 as clsx } from "../../../chunks/index.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let isDark = false;
    let escaneos = [];
    let empleados = [];
    let estadisticas = {
      totalEscaneos: 0,
      escaneosHoy: 0,
      empleadosActivos: 0,
      empleadosInactivos: 0,
      pendientesSincronizar: 0,
      estadoKiosco: "offline"
    };
    let exportando = false;
    function formatearFecha(fecha) {
      if (!fecha) return "---";
      const d = new Date(fecha);
      return d.toLocaleString("es-MX", {
        hour12: false,
        hour: "2-digit",
        minute: "2-digit",
        day: "2-digit",
        month: "2-digit"
      });
    }
    function formatearHoraRelativa(fecha) {
      if (!fecha) return "---";
      const d = new Date(fecha);
      const ahora = /* @__PURE__ */ new Date();
      const diffMs = ahora.getTime() - d.getTime();
      const diffMin = Math.floor(diffMs / 6e4);
      if (diffMin < 1) return "ahora mismo";
      if (diffMin < 60) return `hace ${diffMin} min`;
      if (diffMin < 1440) return `hace ${Math.floor(diffMin / 60)} horas`;
      return `hace ${Math.floor(diffMin / 1440)} días`;
    }
    $$renderer2.push(`<div${attr_class("panel-root svelte-1vlecz5", void 0, { "dark": isDark, "light": !isDark })}><header class="panel-header svelte-1vlecz5"><div class="panel-title-wrap svelte-1vlecz5"><h1 class="svelte-1vlecz5">Panel de Control</h1> <p class="svelte-1vlecz5">Monitoreo en tiempo real del kiosco</p></div> <div class="panel-actions svelte-1vlecz5"><button class="theme-btn svelte-1vlecz5" title="Cambiar tema">`);
    {
      $$renderer2.push("<!--[-1-->");
      $$renderer2.push(`<svg fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="svelte-1vlecz5"><circle cx="12" cy="12" r="5" class="svelte-1vlecz5"></circle><line x1="12" y1="1" x2="12" y2="3" class="svelte-1vlecz5"></line><line x1="12" y1="21" x2="12" y2="23" class="svelte-1vlecz5"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" class="svelte-1vlecz5"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" class="svelte-1vlecz5"></line><line x1="1" y1="12" x2="3" y2="12" class="svelte-1vlecz5"></line><line x1="21" y1="12" x2="23" y2="12" class="svelte-1vlecz5"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" class="svelte-1vlecz5"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" class="svelte-1vlecz5"></line></svg>`);
    }
    $$renderer2.push(`<!--]--></button> <button${attr("disabled", exportando, true)} class="btn btn-report svelte-1vlecz5"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svelte-1vlecz5"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" class="svelte-1vlecz5"></path><polyline points="7 10 12 15 17 10" class="svelte-1vlecz5"></polyline><line x1="12" x2="12" y1="15" y2="3" class="svelte-1vlecz5"></line></svg> ${escape_html("Reporte PDF")}</button> <button class="btn btn-logout svelte-1vlecz5"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="svelte-1vlecz5"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" class="svelte-1vlecz5"></path><polyline points="16 17 21 12 16 7" class="svelte-1vlecz5"></polyline><line x1="21" x2="9" y1="12" y2="12" class="svelte-1vlecz5"></line></svg> Salir</button></div></header> <main class="panel-main svelte-1vlecz5"><div class="grid-cards svelte-1vlecz5"><div class="panel-card svelte-1vlecz5"><div class="card-head svelte-1vlecz5"><div class="card-label svelte-1vlecz5">Estado del Kiosco</div> <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="icon-muted svelte-1vlecz5"><circle cx="12" cy="12" r="10" class="svelte-1vlecz5"></circle><line x1="12" x2="12" y1="8" y2="12" class="svelte-1vlecz5"></line><line x1="12" x2="12.01" y1="16" y2="16" class="svelte-1vlecz5"></line></svg></div> <div class="status-line svelte-1vlecz5"><div${attr_class(`dot ${"dot-offline"}`, "svelte-1vlecz5")}></div> <span class="stat-big capitalize svelte-1vlecz5">${escape_html(estadisticas.estadoKiosco)}</span></div></div> <div class="panel-card svelte-1vlecz5"><div class="card-head svelte-1vlecz5"><div class="card-label svelte-1vlecz5">Total Escaneos</div> <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="icon-blue svelte-1vlecz5"><path d="M3 3v16a2 2 0 0 0 2 2h16" class="svelte-1vlecz5"></path><path d="m7 15 3-3 2 2 4-4" class="svelte-1vlecz5"></path></svg></div> <div class="stat-big text-blue svelte-1vlecz5">${escape_html(estadisticas.totalEscaneos)}</div></div> <div class="panel-card svelte-1vlecz5"><div class="card-head svelte-1vlecz5"><div class="card-label svelte-1vlecz5">Escaneos Hoy</div> <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="icon-green svelte-1vlecz5"><rect x="3" y="4" width="18" height="18" rx="2" ry="2" class="svelte-1vlecz5"></rect><line x1="16" x2="16" y1="2" y2="6" class="svelte-1vlecz5"></line><line x1="8" x2="8" y1="2" y2="6" class="svelte-1vlecz5"></line><line x1="3" x2="21" y1="10" y2="10" class="svelte-1vlecz5"></line></svg></div> <div class="stat-big text-green svelte-1vlecz5">${escape_html(estadisticas.escaneosHoy)}</div></div> <div class="panel-card svelte-1vlecz5"><div class="card-head svelte-1vlecz5"><div class="card-label svelte-1vlecz5">Pendientes</div> <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"${attr_class(clsx("icon-green"), "svelte-1vlecz5")}><circle cx="12" cy="12" r="10" class="svelte-1vlecz5"></circle><path d="M12 6v6l4 2" class="svelte-1vlecz5"></path></svg></div> <div${attr_class(`stat-big ${"text-green"}`, "svelte-1vlecz5")}>${escape_html(estadisticas.pendientesSincronizar)}</div></div></div> <div class="grid-columns svelte-1vlecz5"><div class="panel-card panel-card-lg svelte-1vlecz5"><div class="section-head svelte-1vlecz5"><div class="icon-pill icon-pill-blue svelte-1vlecz5"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="svelte-1vlecz5"><path d="M12 20v-6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v6a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2Z" class="svelte-1vlecz5"></path><path d="M18 20v-6a2 2 0 0 0-2-2h-6" class="svelte-1vlecz5"></path><path d="M22 20v-6a2 2 0 0 0-2-2h-6" class="svelte-1vlecz5"></path><circle cx="12" cy="5" r="3" class="svelte-1vlecz5"></circle></svg></div> <h2 class="svelte-1vlecz5">Últimos Escaneos</h2></div> <div class="list-wrap custom-scrollbar svelte-1vlecz5">`);
    if (escaneos.length === 0) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<div class="empty-state svelte-1vlecz5"><svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" class="svelte-1vlecz5"><path d="M8 2v4" class="svelte-1vlecz5"></path><path d="M16 2v4" class="svelte-1vlecz5"></path><rect width="18" height="18" x="3" y="4" rx="2" class="svelte-1vlecz5"></rect><path d="M3 10h18" class="svelte-1vlecz5"></path><path d="m9 16 2 2 4-4" class="svelte-1vlecz5"></path></svg> <p class="svelte-1vlecz5">Sin escaneos recientes</p></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
      $$renderer2.push(`<!--[-->`);
      const each_array = ensure_array_like(escaneos);
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let scan = each_array[$$index];
        $$renderer2.push(`<div class="list-item svelte-1vlecz5"><div class="svelte-1vlecz5"><p class="item-title svelte-1vlecz5">${escape_html(scan.name)}</p> <p class="item-sub svelte-1vlecz5">${escape_html(formatearFecha(scan.scanned_at))}</p></div> <div class="item-time svelte-1vlecz5">${escape_html(formatearHoraRelativa(scan.scanned_at))}</div></div>`);
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]--></div></div> <div class="panel-card panel-card-lg svelte-1vlecz5"><div class="section-head section-head-between svelte-1vlecz5"><div class="section-head svelte-1vlecz5"><div class="icon-pill icon-pill-green svelte-1vlecz5"><svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="svelte-1vlecz5"><path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" class="svelte-1vlecz5"></path><circle cx="12" cy="7" r="4" class="svelte-1vlecz5"></circle></svg></div> <h2 class="svelte-1vlecz5">Empleados</h2></div> <div class="tag-wrap svelte-1vlecz5"><span class="tag tag-active svelte-1vlecz5">Activos: ${escape_html(estadisticas.empleadosActivos)}</span> <span class="tag tag-inactive svelte-1vlecz5">Inactivos: ${escape_html(estadisticas.empleadosInactivos)}</span></div></div> <div class="list-wrap custom-scrollbar svelte-1vlecz5">`);
    if (empleados.length === 0) {
      $$renderer2.push("<!--[0-->");
      $$renderer2.push(`<div class="empty-state svelte-1vlecz5"><svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1" class="svelte-1vlecz5"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" class="svelte-1vlecz5"></path><circle cx="9" cy="7" r="4" class="svelte-1vlecz5"></circle><path d="M22 21v-2a4 4 0 0 0-3-3.87" class="svelte-1vlecz5"></path><path d="M16 3.13a4 4 0 0 1 0 7.75" class="svelte-1vlecz5"></path></svg> <p class="svelte-1vlecz5">No hay empleados registrados</p></div>`);
    } else {
      $$renderer2.push("<!--[-1-->");
      $$renderer2.push(`<!--[-->`);
      const each_array_1 = ensure_array_like(empleados);
      for (let $$index_1 = 0, $$length = each_array_1.length; $$index_1 < $$length; $$index_1++) {
        let emp = each_array_1[$$index_1];
        $$renderer2.push(`<div class="list-item svelte-1vlecz5"><div class="svelte-1vlecz5"><div class="item-sub mono svelte-1vlecz5">${escape_html(emp.badge_code)}</div> <div class="item-title svelte-1vlecz5">${escape_html(emp.name)}</div></div> <span${attr_class(`tag ${emp.active ? "tag-active" : "tag-inactive"}`, "svelte-1vlecz5")}>${escape_html(emp.active ? "Activo" : "Inactivo")}</span></div>`);
      }
      $$renderer2.push(`<!--]-->`);
    }
    $$renderer2.push(`<!--]--></div></div></div> <div class="grid-footer svelte-1vlecz5"><div class="panel-card mini-card svelte-1vlecz5"><div class="card-label svelte-1vlecz5">Último Escaneo</div> <div class="mini-value svelte-1vlecz5">${escape_html("---")}</div></div> <div class="panel-card mini-card svelte-1vlecz5"><div class="card-label svelte-1vlecz5">Total Empleados</div> <div class="mini-value text-blue svelte-1vlecz5">${escape_html(empleados.length)}</div></div> <div class="panel-card mini-card svelte-1vlecz5"><div class="card-label svelte-1vlecz5">Última Actualización</div> <div class="mini-value mono svelte-1vlecz5">${escape_html((/* @__PURE__ */ new Date()).toLocaleTimeString("es-MX", { hour12: false }))}</div></div></div></main></div>`);
  });
}
export {
  _page as default
};
