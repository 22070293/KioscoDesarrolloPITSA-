import * as server from '../entries/pages/panel/_layout.server.ts.js';

export const index = 2;
let component_cache;
export const component = async () => component_cache ??= (await import('../entries/fallbacks/layout.svelte.js')).default;
export { server };
export const server_id = "src/routes/panel/+layout.server.ts";
export const imports = ["_app/immutable/nodes/2.Be6Ks9gO.js","_app/immutable/chunks/B6gCWS9J.js","_app/immutable/chunks/DE4WClKt.js","_app/immutable/chunks/BB7FV2vT.js","_app/immutable/chunks/2V_oR4hY.js"];
export const stylesheets = [];
export const fonts = [];
