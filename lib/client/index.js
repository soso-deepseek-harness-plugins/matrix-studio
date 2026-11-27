window.__ModuleLoader__.load({
	id: "matrix-studio",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react_jsx_runtime = require("react/jsx-runtime");
		let react = require("react");
		//#region src/client/Icon.tsx
		function StudioIcon({ size = 16, className }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				className,
				width: size,
				height: size,
				viewBox: "0 0 24 24",
				"aria-hidden": "true",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("g", {
					fill: "currentColor",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
							x: "3",
							y: "3",
							width: "7",
							height: "7",
							rx: "1.4"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
							x: "14",
							y: "3",
							width: "7",
							height: "7",
							rx: "1.4"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
							x: "3",
							y: "14",
							width: "7",
							height: "7",
							rx: "1.4"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
							x: "14",
							y: "14",
							width: "7",
							height: "7",
							rx: "1.4",
							opacity: "0.45"
						})
					]
				})
			});
		}
		//#endregion
		//#region src/client/locales.ts
		/** Studio copy. Chinese is the source of truth; English covers the same keys. */
		const zh = {
			panel: "矩阵工坊",
			emptyWorks: "还没有作品",
			loading: "正在读取作品",
			noProfile: "没有当前 profile，作品先放不下",
			untitled: "未命名",
			newWork: "新作品",
			disabledDomain: "这一领域只登记了以后的站名，不能新建作品。",
			stages: "站名",
			works: "作品",
			pages: "页面",
			configLead: "配置属于这个渠道，不会写进作品状态。",
			discoverLead: "发现用来搜索。这一渠道还没有接入，搜索不会发出外部请求。",
			createLead: "创作画布在下一步接入。这里显示这篇作品的渠道和状态。",
			search: "搜索",
			searchQuery: "想找什么",
			searchKeptLead: "这次搜索没有外部结果。可以把这句话留给当前作品。",
			keepEvidence: "收为证据",
			keptEvidence: "已留下",
			keepNeedsWork: "先选择一篇作品，再把这条搜索留给它。",
			keepFailed: "这条证据没有保存",
			evidence: "证据",
			unavailable: "这一渠道还不可用，没有发起外部请求。",
			corruptWork: "无法读取作品 {id}",
			createFailed: "这篇作品没有保存",
			domainMedia: "多媒体运营",
			domainCommerce: "电商",
			domainOffice: "上班",
			channelXhs: "小红书",
			channelWx: "公众号",
			pageConfig: "配置",
			pageDiscover: "发现",
			pageCreate: "创作",
			statusDrafting: "创作中",
			statusPending: "待确认",
			statusDelivered: "已交付",
			statusReview: "待复核",
			install: "安装状态",
			login: "登录状态",
			noSelection: "选择一篇作品，或新建一篇。",
			stageCommercePool: "候选池",
			stageCommerceScreen: "初筛",
			stageCommerceComments: "评论分析",
			stageCommerceDecision: "选品决策",
			stageCommerceListing: "Listing",
			stageCommerceImages: "图片方案",
			stageOfficeInbox: "素材入库",
			stageOfficePoints: "要点提炼",
			stageOfficeDraft: "文稿",
			stageOfficeDeck: "演示结构",
			stageOfficeExport: "导出"
		};
		const en = {
			panel: "Matrix Studio",
			emptyWorks: "No works yet",
			loading: "Loading works",
			noProfile: "No active profile, so works cannot be saved yet",
			untitled: "Untitled",
			newWork: "New work",
			disabledDomain: "This domain only lists its future stations. A work cannot be created.",
			stages: "Stations",
			works: "Works",
			pages: "Pages",
			configLead: "Config belongs to the channel and is not stored as a work’s state.",
			discoverLead: "Discover searches this channel. It is not connected, so search makes no external request.",
			createLead: "The canvas comes in the next change. This page shows the work’s channel and status.",
			search: "Search",
			searchQuery: "What to look for",
			searchKeptLead: "This search has no external result. You can keep this request on the current work.",
			keepEvidence: "Keep as evidence",
			keptEvidence: "Kept",
			keepNeedsWork: "Select a work, then keep this search on it.",
			keepFailed: "This evidence was not saved",
			evidence: "Evidence",
			unavailable: "This channel is unavailable, and no external request was made.",
			corruptWork: "Cannot read work {id}",
			createFailed: "This work was not saved",
			domainMedia: "Media",
			domainCommerce: "Commerce",
			domainOffice: "Office",
			channelXhs: "Xiaohongshu",
			channelWx: "WeChat Official Account",
			pageConfig: "Config",
			pageDiscover: "Discover",
			pageCreate: "Create",
			statusDrafting: "Drafting",
			statusPending: "Needs confirmation",
			statusDelivered: "Delivered",
			statusReview: "Needs review",
			install: "Install",
			login: "Sign-in",
			noSelection: "Select a work, or create one.",
			stageCommercePool: "Candidate pool",
			stageCommerceScreen: "First pass",
			stageCommerceComments: "Review analysis",
			stageCommerceDecision: "Product decision",
			stageCommerceListing: "Listing",
			stageCommerceImages: "Image plan",
			stageOfficeInbox: "Source inbox",
			stageOfficePoints: "Key points",
			stageOfficeDraft: "Draft",
			stageOfficeDeck: "Deck structure",
			stageOfficeExport: "Export"
		};
		const NS = "matrix-studio";
		//#endregion
		//#region src/client/remote.ts
		function strictCodec(typeSymbol, parse) {
			return {
				mode: "strict",
				typeSymbol,
				create: () => ({ parse }),
				jsonSchema: { description: typeSymbol }
			};
		}
		const stringCodec = strictCodec("string", (value) => {
			if (typeof value !== "string") throw new Error("matrix-studio: remote argument must be a string");
			return value;
		});
		const identity = (typeSymbol) => strictCodec(typeSymbol, (value) => value);
		const evidenceCodec = strictCodec("matrix-studio#Evidence", (value) => {
			if (value === null || typeof value !== "object" || Array.isArray(value)) throw new Error("matrix-studio: evidence must be an object");
			const raw = value;
			if (typeof raw.id !== "string" || raw.id.length === 0) throw new Error("matrix-studio: evidence id is missing");
			if (typeof raw.source !== "string" || raw.source.length === 0) throw new Error("matrix-studio: evidence source is missing");
			if (typeof raw.capturedAt !== "string" || raw.capturedAt.length === 0) throw new Error("matrix-studio: evidence time is missing");
			if (typeof raw.excerpt !== "string") throw new Error("matrix-studio: evidence excerpt is missing");
			return {
				id: raw.id,
				source: raw.source,
				capturedAt: raw.capturedAt,
				excerpt: raw.excerpt
			};
		});
		/** Mount this before reading `ctx.remote.studio`. Nothing else publishes the namespace. */
		const studioRemote = {
			package: "matrix-studio",
			descriptors: [
				{
					id: "matrix-studio#studio/listWorks",
					service: "studio",
					namespace: "studio",
					method: "listWorks",
					invocation: { kind: "direct" },
					parameters: [],
					cancellation: { parameter: "signal" },
					result: identity("matrix-studio#WorkList")
				},
				{
					id: "matrix-studio#studio/createWork",
					service: "studio",
					namespace: "studio",
					method: "createWork",
					invocation: { kind: "direct" },
					parameters: [{
						name: "channel",
						wire: "channel",
						source: "json",
						codec: stringCodec
					}],
					cancellation: { parameter: "signal" },
					result: identity("matrix-studio#Work")
				},
				{
					id: "matrix-studio#studio/addEvidence",
					service: "studio",
					namespace: "studio",
					method: "addEvidence",
					invocation: { kind: "direct" },
					parameters: [{
						name: "workId",
						wire: "workId",
						source: "json",
						codec: stringCodec
					}, {
						name: "evidence",
						wire: "evidence",
						source: "json",
						codec: evidenceCodec
					}],
					cancellation: { parameter: "signal" },
					result: identity("matrix-studio#Work")
				},
				{
					id: "matrix-studio#studio/callAdapter",
					service: "studio",
					namespace: "studio",
					method: "callAdapter",
					invocation: { kind: "direct" },
					parameters: [
						{
							name: "channel",
							wire: "channel",
							source: "json",
							codec: stringCodec
						},
						{
							name: "method",
							wire: "method",
							source: "json",
							codec: stringCodec
						},
						{
							name: "input",
							wire: "input",
							source: "json",
							codec: stringCodec
						}
					],
					cancellation: { parameter: "signal" },
					result: identity("matrix-studio#AdapterOutcome")
				}
			]
		};
		//#endregion
		//#region src/shared/domain.ts
		/**
		* Commerce and office station names are the ones registered when the studio
		* shell was planned. They are labels only: those domains have no channels.
		*/
		const domains = [
			{
				id: "media",
				enabled: true,
				stages: [],
				channels: ["xhs", "wx"]
			},
			{
				id: "commerce",
				enabled: false,
				stages: [
					"stageCommercePool",
					"stageCommerceScreen",
					"stageCommerceComments",
					"stageCommerceDecision",
					"stageCommerceListing",
					"stageCommerceImages"
				],
				channels: []
			},
			{
				id: "office",
				enabled: false,
				stages: [
					"stageOfficeInbox",
					"stageOfficePoints",
					"stageOfficeDraft",
					"stageOfficeDeck",
					"stageOfficeExport"
				],
				channels: []
			}
		];
		//#endregion
		//#region src/shared/work.ts
		function createWorkId() {
			return globalThis.crypto.randomUUID();
		}
		/**
		* Stack the work list above the page when the panel is below the compact threshold.
		* @param width - measured panel width in CSS pixels.
		*/
		function layoutForWidth(width) {
			if (!Number.isFinite(width) || width < 720) return "stack";
			return "split";
		}
		//#endregion
		//#region src/client/styles.ts
		/**
		* Studio chrome. Colors come from the host alias tokens.
		* Narrow panels stack the work list above the current page. Page names stay in the flow.
		*/
		const studioCss = `
.matrix-studio {
  box-sizing: border-box;
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  align-items: stretch;
  gap: 0.75rem;
  min-width: 0;
  min-height: 0;
  height: 100%;
  overflow: auto;
  padding: 0.75rem 1rem 1rem;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
}
[data-platform='darwin'] .matrix-studio-main {
  padding-top: var(--dsh-frame-top-clearance, 0px);
}
.matrix-studio button {
  margin: 0;
  padding: 0.25rem 0.6rem;
  font: inherit;
  color: var(--dsw-alias-label-primary);
  background: transparent;
  border: 1px solid transparent;
  border-radius: 999px;
  cursor: pointer;
}
.matrix-studio button:focus-visible {
  outline: 2px solid var(--dsw-alias-label-tertiary);
  outline-offset: 1px;
}
.matrix-studio button[aria-selected="true"],
.matrix-studio button[aria-current="true"] {
  border-color: var(--dsw-alias-label-tertiary);
}
.matrix-studio-bar,
.matrix-studio-sub,
.matrix-studio-pages {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
  min-width: 0;
}
.matrix-studio-brand {
  font-weight: 600;
  margin-right: 0.25rem;
}
.matrix-studio-muted {
  color: var(--dsw-alias-label-secondary);
}
.matrix-studio-split {
  display: flex;
  flex: 1 1 auto;
  gap: 0.75rem;
  min-width: 0;
  min-height: 0;
}
.matrix-studio[data-layout="split"] .matrix-studio-split {
  flex-direction: row;
  align-items: stretch;
}
.matrix-studio[data-layout="stack"] .matrix-studio-split {
  flex-direction: column;
}
.matrix-studio-list {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.35rem;
  min-width: 0;
}
.matrix-studio[data-layout="split"] .matrix-studio-list {
  flex: 0 0 16rem;
}
.matrix-studio-work {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  border-radius: 0.6rem;
  text-align: start;
}
.matrix-studio-work small {
  color: var(--dsw-alias-label-secondary);
}
.matrix-studio-desk {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 0.6rem;
  min-width: 0;
}
.matrix-studio-result {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.4rem;
  min-width: 0;
}
.matrix-studio-stages {
  margin: 0;
  padding-left: 1.2rem;
}
.matrix-studio input {
  font: inherit;
  color: var(--dsw-alias-label-primary);
  background: transparent;
  border: 1px solid var(--dsw-alias-label-tertiary);
  border-radius: 0.4rem;
  padding: 0.3rem 0.5rem;
}
.matrix-studio [role="alert"] {
  color: var(--dsw-alias-label-primary);
}
`;
		let installed = false;
		function ensureStyles() {
			if (installed || typeof document === "undefined") return;
			const current = document.querySelector("style[data-matrix-studio]");
			if (current !== null) {
				if (current.textContent !== studioCss) current.textContent = studioCss;
				installed = true;
				return;
			}
			const style = document.createElement("style");
			style.dataset.matrixStudio = "";
			style.textContent = studioCss;
			document.head.appendChild(style);
			installed = true;
		}
		//#endregion
		//#region src/client/Studio.tsx
		/**
		* Centre-column shell. It does not read a chat session: the left-sidebar row
		* opens this panel on its own. Config and discover are page state, not work state.
		*/
		const DOMAIN_LABEL = {
			media: "domainMedia",
			commerce: "domainCommerce",
			office: "domainOffice"
		};
		const CHANNEL_LABEL = {
			xhs: "channelXhs",
			wx: "channelWx"
		};
		const PAGE_LABEL = {
			config: "pageConfig",
			discover: "pageDiscover",
			create: "pageCreate"
		};
		const STATUS_LABEL = {
			创作中: "statusDrafting",
			待确认: "statusPending",
			已交付: "statusDelivered",
			待复核: "statusReview"
		};
		/** Centre page. The slot passes locale `t` and the remote methods; a session id is not required. */
		function StudioMain({ t, listWorks, createWork, addEvidence, callAdapter }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Studio, {
				t,
				api: (0, react.useMemo)(() => ({
					listWorks,
					createWork,
					addEvidence,
					callAdapter
				}), [
					listWorks,
					createWork,
					addEvidence,
					callAdapter
				]),
				host: "main"
			});
		}
		function Studio({ t, api, host, width }) {
			ensureStyles();
			const rootRef = (0, react.useRef)(null);
			const measured = useWidth(rootRef, width);
			const layout = layoutForWidth(width ?? measured);
			const [domainId, setDomainId] = (0, react.useState)("media");
			const [channel, setChannel] = (0, react.useState)("xhs");
			const [page, setPage] = (0, react.useState)("create");
			const [works, setWorks] = (0, react.useState)([]);
			const [errors, setErrors] = (0, react.useState)([]);
			const [loading, setLoading] = (0, react.useState)(true);
			const [selectedId, setSelectedId] = (0, react.useState)(void 0);
			const [notice, setNotice] = (0, react.useState)(void 0);
			const domain = domains.find((item) => item.id === domainId);
			const visible = works.filter((work) => work.channel === channel);
			const selected = visible.find((work) => work.id === selectedId);
			(0, react.useEffect)(() => {
				let cancel = false;
				api.listWorks().then((list) => {
					if (cancel) return;
					setWorks(list.works);
					setErrors(list.errors);
					setLoading(false);
				}, () => {
					if (cancel) return;
					setLoading(false);
					setNotice(t("noProfile"));
				});
				return () => {
					cancel = true;
				};
			}, [api, t]);
			if (domain === void 0) return null;
			const activeDomain = domain;
			async function create() {
				if (!activeDomain.enabled) return;
				setNotice(void 0);
				try {
					const work = await api.createWork(channel);
					setWorks((current) => [...current, work]);
					setSelectedId(work.id);
				} catch {
					setNotice(t("createFailed"));
				}
			}
			async function keepEvidence(evidence) {
				if (selected === void 0) return;
				setNotice(void 0);
				const work = await api.addEvidence(selected.id, evidence);
				setWorks((current) => current.map((item) => item.id === work.id ? work : item));
			}
			function chooseChannel(next) {
				setChannel(next);
				setSelectedId((current) => {
					return works.find((item) => item.id === current)?.channel === next ? current : void 0;
				});
			}
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				ref: rootRef,
				className: host === "main" ? "matrix-studio matrix-studio-main" : "matrix-studio",
				"data-studio": "shell",
				"data-layout": layout,
				"data-domain": activeDomain.id,
				"data-session": "none",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "matrix-studio-bar",
					role: "tablist",
					"aria-label": t("panel"),
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "matrix-studio-brand",
						children: t("panel")
					}), domains.map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						role: "tab",
						"aria-selected": item.id === activeDomain.id,
						onClick: () => {
							setDomainId(item.id);
						},
						children: t(DOMAIN_LABEL[item.id])
					}, item.id))]
				}), activeDomain.enabled ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(EnabledDomain, {
					t,
					api,
					channel,
					page,
					visible,
					selected,
					selectedId,
					loading,
					errors,
					notice,
					onChannel: chooseChannel,
					onPage: setPage,
					onSelect: setSelectedId,
					onCreate: () => {
						create();
					},
					onKeep: keepEvidence
				}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("disabledDomain") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ol", {
					className: "matrix-studio-stages",
					"aria-label": t("stages"),
					children: activeDomain.stages.map((stage) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("li", { children: t(stage) }, stage))
				})] })]
			});
		}
		function EnabledDomain(props) {
			const { t, channel, page, visible, selected, loading, errors, notice } = props;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				className: "matrix-studio-sub",
				role: "tablist",
				"aria-label": t("domainMedia"),
				children: ["xhs", "wx"].map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					role: "tab",
					"aria-selected": item === channel,
					onClick: () => {
						props.onChannel(item);
					},
					children: t(CHANNEL_LABEL[item])
				}, item))
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "matrix-studio-split",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "matrix-studio-list",
					role: "list",
					"aria-label": t("works"),
					children: [
						loading ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "matrix-studio-muted",
							children: t("loading")
						}) : null,
						!loading && visible.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "matrix-studio-muted",
							"data-empty": "works",
							children: t("emptyWorks")
						}) : null,
						visible.map((work) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							role: "listitem",
							className: "matrix-studio-work",
							"data-work-id": work.id,
							"aria-current": work.id === props.selectedId ? "true" : void 0,
							onClick: () => {
								props.onSelect(work.id);
							},
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: work.title.length > 0 ? work.title : t("untitled") }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("small", { children: [
								t(STATUS_LABEL[work.status]),
								" · ",
								t(CHANNEL_LABEL[work.channel])
							] })]
						}, work.id)),
						errors.map((error) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							role: "alert",
							children: t("corruptWork", { id: error.id })
						}, error.id)),
						notice !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							role: "alert",
							children: notice
						}) : null,
						loading ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: props.onCreate,
							children: t("newWork")
						})
					]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "matrix-studio-desk",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "matrix-studio-pages",
						role: "tablist",
						"aria-label": t("pages"),
						children: [
							"config",
							"discover",
							"create"
						].map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							role: "tab",
							"data-page-tab": item,
							"aria-selected": item === page,
							onClick: () => {
								props.onPage(item);
							},
							children: t(PAGE_LABEL[item])
						}, item))
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PageBody, {
						t,
						api: props.api,
						channel,
						page,
						selected,
						onKeep: props.onKeep
					})]
				})]
			})] });
		}
		function PageBody({ t, api, channel, page, selected, onKeep }) {
			if (page === "config") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ConfigPage, {
				t,
				api,
				channel
			});
			if (page === "discover") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(DiscoverPage, {
				t,
				api,
				channel,
				selected,
				onKeep
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CreatePage, {
				t,
				selected
			});
		}
		function ConfigPage({ t, api, channel }) {
			const [install, setInstall] = (0, react.useState)(void 0);
			const [login, setLogin] = (0, react.useState)(void 0);
			(0, react.useEffect)(() => {
				let cancel = false;
				api.callAdapter(channel, "installStatus").then((result) => {
					if (!cancel) setInstall(result);
				});
				api.callAdapter(channel, "loginStatus").then((result) => {
					if (!cancel) setLogin(result);
				});
				return () => {
					cancel = true;
				};
			}, [api, channel]);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				"data-page": "config",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("configLead") }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", { children: [
						t("install"),
						": ",
						install?.status === "unavailable" ? t("unavailable") : install?.reason
					] }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", { children: [
						t("login"),
						": ",
						login?.status === "unavailable" ? t("unavailable") : login?.reason
					] })
				]
			});
		}
		function DiscoverPage({ t, api, channel, selected, onKeep }) {
			const [query, setQuery] = (0, react.useState)("");
			const [result, setResult] = (0, react.useState)(void 0);
			const [pending, setPending] = (0, react.useState)(void 0);
			const [kept, setKept] = (0, react.useState)(false);
			const [keepNotice, setKeepNotice] = (0, react.useState)(void 0);
			(0, react.useEffect)(() => {
				setResult(void 0);
				setPending(void 0);
				setKept(false);
				setKeepNotice(void 0);
			}, [channel]);
			async function onSubmit(event) {
				event.preventDefault();
				setKept(false);
				setKeepNotice(void 0);
				const outcome = await api.callAdapter(channel, "search", query);
				setResult(outcome);
				const excerpt = query.trim();
				if (excerpt.length === 0) {
					setPending(void 0);
					return;
				}
				setPending({
					id: createWorkId(),
					source: channel,
					capturedAt: (/* @__PURE__ */ new Date()).toISOString(),
					excerpt
				});
			}
			async function keep() {
				if (pending === void 0) return;
				if (selected === void 0) {
					setKeepNotice(t("keepNeedsWork"));
					return;
				}
				setKeepNotice(void 0);
				try {
					await onKeep(pending);
					setKept(true);
				} catch {
					setKeepNotice(t("keepFailed"));
				}
			}
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				"data-page": "discover",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("discoverLead") }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("form", {
						onSubmit: (event) => {
							onSubmit(event);
						},
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							"aria-label": t("searchQuery"),
							value: query,
							onChange: (event) => {
								setQuery(event.target.value);
							}
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "submit",
							children: t("search")
						})]
					}),
					pending !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("article", {
						className: "matrix-studio-result",
						"data-search-result": pending.excerpt,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: pending.excerpt }),
							result?.status === "unavailable" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								"data-adapter": "unavailable",
								children: t("unavailable")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("searchKeptLead") })] }) : null,
							kept ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("keptEvidence") }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: () => {
									keep();
								},
								children: t("keepEvidence")
							}),
							keepNotice !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								role: "alert",
								children: keepNotice
							}) : null
						]
					}) : null
				]
			});
		}
		function CreatePage({ t, selected }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				"data-page": "create",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("createLead") }), selected === void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: "matrix-studio-muted",
					children: t("noSelection")
				}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: selected.title.length > 0 ? selected.title : t("untitled") }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t(CHANNEL_LABEL[selected.channel]) }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t(STATUS_LABEL[selected.status]) }),
					selected.evidence.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
						"aria-label": t("evidence"),
						children: selected.evidence.map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("li", { children: item.excerpt }, item.id))
					}) : null
				] })]
			});
		}
		function useWidth(ref, override) {
			const [width, setWidth] = (0, react.useState)(override ?? 0);
			(0, react.useEffect)(() => {
				if (override !== void 0) {
					setWidth(override);
					return;
				}
				const element = ref.current;
				if (element === null) return void 0;
				const apply = () => {
					const next = element.getBoundingClientRect().width;
					if (next > 0) setWidth(next);
				};
				apply();
				if (typeof ResizeObserver === "undefined") return void 0;
				const observer = new ResizeObserver(() => {
					apply();
				});
				observer.observe(element);
				return () => {
					observer.disconnect();
				};
			}, [override, ref]);
			return width;
		}
		//#endregion
		//#region src/client/index.ts
		const PANEL_ID = "matrix-studio";
		/**
		* Cordis services this plugin waits for before `apply`.
		* `remote.studio` is not in this list: `apply` mounts it, then a child context injects it.
		*/
		const inject = [
			"slots",
			"locale",
			"remote"
		];
		async function unwrap(pending) {
			const result = await pending;
			if (result.ok !== true) throw new Error("matrix-studio remote failed");
			return result.value;
		}
		/**
		* Register the sidebar row and the centre panel.
		* @param ctx - browser plugin context.
		*/
		async function apply(ctx) {
			await ctx.remote.$mount(studioRemote);
			ctx.effect(() => ctx.locale.register(NS, {
				zh,
				en
			}), "matrix-studio: dictionaries");
			const t = ctx.locale.bind(NS);
			ctx.inject(["remote.studio"], (studioCtx) => {
				const api = {
					listWorks: () => unwrap(studioCtx.remote.studio.listWorks()),
					createWork: (channel) => unwrap(studioCtx.remote.studio.createWork(channel)),
					addEvidence: (workId, evidence) => unwrap(studioCtx.remote.studio.addEvidence(workId, evidence)),
					callAdapter: (channel, method, input = "") => unwrap(studioCtx.remote.studio.callAdapter(channel, method, input))
				};
				studioCtx.slots.inject("sidebar.panellist", () => studioCtx.slots.register({
					name: "sidebar.panellist",
					id: PANEL_ID,
					order: 40,
					locale: NS,
					label: () => t("panel")
				}, StudioIcon));
				studioCtx.slots.inject("main", () => studioCtx.slots.register({
					name: "main",
					key: PANEL_ID,
					locale: NS,
					inject: () => api
				}, StudioMain));
			});
		}
		//#endregion
		exports.PANEL_ID = PANEL_ID;
		exports.apply = apply;
		exports.inject = inject;
		return module.exports;
	}
});

//# sourceMappingURL=index.js.map