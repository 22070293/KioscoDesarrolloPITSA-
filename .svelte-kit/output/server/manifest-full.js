export const manifest = (() => {
function __memo(fn) {
	let value;
	return () => value ??= (value = fn());
}

return {
	appDir: "_app",
	appPath: "_app",
	assets: new Set(["P.jpg","PI.png","PITZA-LOGO.jpg","robots.txt"]),
	mimeTypes: {".jpg":"image/jpeg",".png":"image/png",".txt":"text/plain"},
	_: {
		client: {start:"_app/immutable/entry/start.BoWsylyf.js",app:"_app/immutable/entry/app.1I9lIXTg.js",imports:["_app/immutable/entry/start.BoWsylyf.js","_app/immutable/chunks/BdPi1Ago.js","_app/immutable/chunks/DE4WClKt.js","_app/immutable/chunks/BnSojSLk.js","_app/immutable/entry/app.1I9lIXTg.js","_app/immutable/chunks/DE4WClKt.js","_app/immutable/chunks/B2jMYK5J.js","_app/immutable/chunks/B6gCWS9J.js","_app/immutable/chunks/BnSojSLk.js","_app/immutable/chunks/D459nR_C.js","_app/immutable/chunks/2V_oR4hY.js","_app/immutable/chunks/Disbpbo_.js"],stylesheets:[],fonts:[],uses_env_dynamic_public:false},
		nodes: [
			__memo(() => import('./nodes/0.js')),
			__memo(() => import('./nodes/1.js')),
			__memo(() => import('./nodes/2.js')),
			__memo(() => import('./nodes/3.js')),
			__memo(() => import('./nodes/4.js')),
			__memo(() => import('./nodes/5.js')),
			__memo(() => import('./nodes/6.js'))
		],
		remotes: {
			
		},
		routes: [
			{
				id: "/agregar",
				pattern: /^\/agregar\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 3 },
				endpoint: null
			},
			{
				id: "/login",
				pattern: /^\/login\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 4 },
				endpoint: null
			},
			{
				id: "/panel",
				pattern: /^\/panel\/?$/,
				params: [],
				page: { layouts: [0,2,], errors: [1,,], leaf: 5 },
				endpoint: null
			},
			{
				id: "/principal",
				pattern: /^\/principal\/?$/,
				params: [],
				page: { layouts: [0,], errors: [1,], leaf: 6 },
				endpoint: null
			}
		],
		prerendered_routes: new Set([]),
		matchers: async () => {
			
			return {  };
		},
		server_assets: {}
	}
}
})();
