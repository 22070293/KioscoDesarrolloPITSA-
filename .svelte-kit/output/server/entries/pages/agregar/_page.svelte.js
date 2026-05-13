import { a as attr, e as escape_html, a2 as ensure_array_like, a3 as attr_class } from "../../../chunks/index.js";
function _page($$renderer, $$props) {
  $$renderer.component(($$renderer2) => {
    let empleados = [];
    let nuevoCodigo = "";
    let nuevoNombre = "";
    let loading = false;
    const API_URL = "http://localhost:3000/api";
    async function cargarEmpleados() {
      try {
        const res = await fetch(`${API_URL}/employees`);
        if (res.ok) {
          empleados = await res.json();
        }
      } catch (e) {
        console.error("Error al cargar empleados:", e);
      }
    }
    cargarEmpleados();
    $$renderer2.push(`<div class="min-h-screen bg-gray-900 text-white p-6"><div class="flex justify-between items-center mb-6"><div><h1 class="text-3xl font-bold">Agregar Empleados</h1> <p class="text-gray-400 text-sm mt-1">Gestiona las credenciales del personal</p></div> <a href="/principal" class="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded-lg transition">Volver al kiosco</a></div> `);
    {
      $$renderer2.push("<!--[-1-->");
    }
    $$renderer2.push(`<!--]--> <div class="grid grid-cols-1 lg:grid-cols-3 gap-6"><div class="bg-gray-800 rounded-xl p-6"><h2 class="text-xl font-bold mb-4">Nuevo Empleado</h2> <div class="space-y-4"><input type="text"${attr("value", nuevoCodigo)} placeholder="Codigo (ej: EMP006)" class="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2 uppercase"/> <input type="text"${attr("value", nuevoNombre)} placeholder="Nombre completo" class="w-full bg-gray-700 border border-gray-600 rounded-lg px-4 py-2"/> <button${attr("disabled", loading, true)} class="w-full bg-green-600 hover:bg-green-700 disabled:opacity-50 px-4 py-2 rounded-lg font-semibold">${escape_html("Guardar Empleado")}</button></div></div> <div class="lg:col-span-2 bg-gray-800 rounded-xl p-6"><h2 class="text-xl font-bold mb-4">Empleados Registrados (${escape_html(empleados.length)})</h2> <div class="overflow-x-auto"><table class="w-full"><thead class="border-b border-gray-700"><tr class="text-left text-gray-400"><th class="pb-2">Codigo</th><th class="pb-2">Nombre</th><th class="pb-2">Estado</th><th class="pb-2">Acciones</th></tr></thead><tbody>`);
    const each_array = ensure_array_like(empleados);
    if (each_array.length !== 0) {
      $$renderer2.push("<!--[-->");
      for (let $$index = 0, $$length = each_array.length; $$index < $$length; $$index++) {
        let emp = each_array[$$index];
        $$renderer2.push(`<tr class="border-b border-gray-700"><td class="py-3 font-mono text-sm">${escape_html(emp.badge_code)}</td><td class="py-3">${escape_html(emp.name)}</td><td class="py-3"><span${attr_class(`px-2 py-1 rounded-full text-xs font-semibold ${emp.active ? "bg-green-600" : "bg-red-600"}`)}>${escape_html(emp.active ? "Activo" : "Inactivo")}</span></td><td class="py-3"><div class="flex gap-2"><button class="text-sm bg-yellow-600 hover:bg-yellow-700 px-3 py-1 rounded transition">${escape_html(emp.active ? "Desactivar" : "Activar")}</button> <button class="text-sm bg-red-600 hover:bg-red-700 px-3 py-1 rounded transition">Eliminar</button></div></td></tr>`);
      }
    } else {
      $$renderer2.push("<!--[!-->");
      $$renderer2.push(`<tr><td colspan="4" class="py-8 text-center text-gray-500">No hay empleados registrados</td></tr>`);
    }
    $$renderer2.push(`<!--]--></tbody></table></div></div></div></div>`);
  });
}
export {
  _page as default
};
