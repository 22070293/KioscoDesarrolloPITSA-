import { a3 as attr_class, a as attr, e as escape_html } from "../../../chunks/index.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let usuario = "";
    let contrasena = "";
    let loading = false;
    let isDark = false;
    $$renderer2.push(`<div${attr_class("login-root svelte-1x05zx6", void 0, { "dark": isDark, "light": !isDark })}><div class="card svelte-1x05zx6"><div class="card-glow svelte-1x05zx6"></div> <button class="toggle-btn svelte-1x05zx6" title="Cambiar tema">`);
    {
      $$renderer2.push("<!--[-1-->");
      $$renderer2.push(`<svg fill="none" viewBox="0 0 24 24" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="svelte-1x05zx6"><circle cx="12" cy="12" r="5" class="svelte-1x05zx6"></circle><line x1="12" y1="1" x2="12" y2="3" class="svelte-1x05zx6"></line><line x1="12" y1="21" x2="12" y2="23" class="svelte-1x05zx6"></line><line x1="4.22" y1="4.22" x2="5.64" y2="5.64" class="svelte-1x05zx6"></line><line x1="18.36" y1="18.36" x2="19.78" y2="19.78" class="svelte-1x05zx6"></line><line x1="1" y1="12" x2="3" y2="12" class="svelte-1x05zx6"></line><line x1="21" y1="12" x2="23" y2="12" class="svelte-1x05zx6"></line><line x1="4.22" y1="19.78" x2="5.64" y2="18.36" class="svelte-1x05zx6"></line><line x1="18.36" y1="5.64" x2="19.78" y2="4.22" class="svelte-1x05zx6"></line></svg>`);
    }
    $$renderer2.push(`<!--]--></button> <div class="icon-wrap svelte-1x05zx6"><img src="/PI.png" alt="Logo" class="logo-img svelte-1x05zx6"/></div> <h1 class="card-title svelte-1x05zx6">Panel de Control</h1> <p class="card-sub svelte-1x05zx6">Acceso restringido · Personal autorizado</p> <div class="divider svelte-1x05zx6"></div> <div class="field svelte-1x05zx6"><label class="svelte-1x05zx6">Usuario</label> <input type="text"${attr("value", usuario)} placeholder="Ingrese su usuario" autofocus="" class="svelte-1x05zx6"/></div> <div class="field svelte-1x05zx6"><label class="svelte-1x05zx6">Contraseña</label> <input type="password"${attr("value", contrasena)} placeholder="Ingrese su contraseña" class="svelte-1x05zx6"/></div> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> <button class="btn svelte-1x05zx6"${attr("disabled", loading, true)}>${escape_html("Iniciar Sesión")}</button> <p class="foot-note svelte-1x05zx6">Sistema Kiosco PITZA</p></div></div>`);
  });
}
export {
  _page as default
};
