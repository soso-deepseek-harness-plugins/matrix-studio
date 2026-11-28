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
			emptyWorksHint: "新建一篇，再去发现里把搜索留给它。",
			loading: "正在读取作品",
			noProfile: "没有当前 profile，作品先放不下",
			untitled: "未命名",
			newWork: "新作品",
			disabledDomain: "这一领域只登记了以后的站名，不能新建作品。",
			comingSoon: "稍后开放",
			stages: "站名",
			works: "作品",
			channels: "渠道",
			pages: "页面",
			configLead: "配置属于这个渠道，不会写进作品状态。",
			discoverLead: "发现用来搜索。这一渠道还没有接入，搜索不会发出外部请求。",
			createLead: "左边是这篇渠道的稿子。点中一块，再在右边说明怎么改。",
			draft: "渲染稿",
			talk: "本篇对话",
			boundSession: "这场会话 {id}",
			sessionMissing: "这场会话还没有绑上",
			transcript: "对话记录",
			noBlocks: "这篇还没有可点的块。",
			emptyCover: "封面",
			noBlockSelected: "还没有选中的块",
			clearSelection: "清除",
			askBlock: "对着选中的块说",
			askPlaceholder: "这段再口语一点",
			sendTurn: "调整这段",
			acceptPatch: "接受",
			rejectPatch: "放弃",
			stalePatch: "这份替换已经过期，没有写入。",
			turnUnavailable: "宿主还不能为这篇作品提交一轮，稿子没有改。",
			turnFailed: "这一轮没有完成，稿子没有改。",
			search: "搜索",
			searchQuery: "想找什么",
			searchKeptLead: "这次搜索没有外部结果。可以把这句话留给当前作品。",
			keepEvidence: "收为证据",
			keptEvidence: "已留下",
			keepNeedsWork: "先选择一篇作品，再把这条搜索留给它。",
			keepFailed: "这条证据没有保存",
			evidence: "证据",
			noEvidence: "发现页可以把搜索收成证据。",
			unavailable: "这一渠道还不可用，没有发起外部请求。",
			unavailableShort: "未接入",
			corruptWork: "无法读取作品 {id}",
			createFailed: "这篇作品没有保存",
			editWork: "编辑",
			deleteWork: "删除",
			saveEdit: "保存",
			cancelEdit: "取消",
			confirmDelete: "确认删除",
			workTitle: "作品名称",
			renameFailed: "这篇作品没有改名",
			deleteFailed: "这篇作品没有删除",
			domainMedia: "多媒体运营",
			domainCommerce: "电商",
			domainOffice: "办公",
			domainStock: "股票",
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
			emptyWorksHint: "Create one, then keep a search on it from Discover.",
			loading: "Loading works",
			noProfile: "No active profile, so works cannot be saved yet",
			untitled: "Untitled",
			newWork: "New work",
			disabledDomain: "This domain only lists its future stations. A work cannot be created.",
			comingSoon: "Opens later",
			stages: "Stations",
			works: "Works",
			channels: "Channels",
			pages: "Pages",
			configLead: "Config belongs to the channel and is not stored as a work’s state.",
			discoverLead: "Discover searches this channel. It is not connected, so search makes no external request.",
			createLead: "The channel draft is on the left. Select a block, then say how to change it.",
			draft: "Draft",
			talk: "This work’s conversation",
			boundSession: "Session {id}",
			sessionMissing: "This work has no session yet",
			transcript: "Transcript",
			noBlocks: "This work has no blocks to select yet.",
			emptyCover: "Cover",
			noBlockSelected: "No block selected",
			clearSelection: "Clear",
			askBlock: "Tell it about the selected block",
			askPlaceholder: "Make this more conversational",
			sendTurn: "Revise this",
			acceptPatch: "Accept",
			rejectPatch: "Reject",
			stalePatch: "This replacement is stale and was not written.",
			turnUnavailable: "The host cannot submit a turn for this work yet, so the draft is unchanged.",
			turnFailed: "This turn did not finish, and the draft is unchanged.",
			search: "Search",
			searchQuery: "What to look for",
			searchKeptLead: "This search has no external result. You can keep this request on the current work.",
			keepEvidence: "Keep as evidence",
			keptEvidence: "Kept",
			keepNeedsWork: "Select a work, then keep this search on it.",
			keepFailed: "This evidence was not saved",
			evidence: "Evidence",
			noEvidence: "Discover can keep a search here as evidence.",
			unavailable: "This channel is unavailable, and no external request was made.",
			unavailableShort: "Not connected",
			corruptWork: "Cannot read work {id}",
			createFailed: "This work was not saved",
			editWork: "Edit",
			deleteWork: "Delete",
			saveEdit: "Save",
			cancelEdit: "Cancel",
			confirmDelete: "Confirm delete",
			workTitle: "Work title",
			renameFailed: "This work was not renamed",
			deleteFailed: "This work was not deleted",
			domainMedia: "Media",
			domainCommerce: "Commerce",
			domainOffice: "Office",
			domainStock: "Stocks",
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
		const patchCodec = strictCodec("matrix-studio#Patch", (value) => {
			if (value === null || typeof value !== "object" || Array.isArray(value)) throw new Error("matrix-studio: patch must be an object");
			const raw = value;
			if (typeof raw.blockId !== "string" || raw.blockId.length === 0) throw new Error("matrix-studio: patch block is missing");
			if (typeof raw.baseRevision !== "number" || !Number.isInteger(raw.baseRevision) || raw.baseRevision < 1) throw new Error("matrix-studio: patch revision is missing");
			if (typeof raw.replacement !== "string") throw new Error("matrix-studio: patch text is missing");
			return {
				blockId: raw.blockId,
				baseRevision: raw.baseRevision,
				replacement: raw.replacement
			};
		});
		const selectionCodec = strictCodec("matrix-studio#Selection", (value) => {
			if (value === null) return null;
			if (value === void 0 || typeof value !== "object" || Array.isArray(value)) throw new Error("matrix-studio: selection must be an object");
			const raw = value;
			if (typeof raw.blockId !== "string" || raw.blockId.length === 0) throw new Error("matrix-studio: selection block is missing");
			if (typeof raw.quote !== "string") throw new Error("matrix-studio: selection quote is missing");
			if (typeof raw.revision !== "number" || !Number.isInteger(raw.revision) || raw.revision < 1) throw new Error("matrix-studio: selection revision is missing");
			return {
				blockId: raw.blockId,
				quote: raw.quote,
				revision: raw.revision
			};
		});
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
					id: "matrix-studio#studio/ensureSession",
					service: "studio",
					namespace: "studio",
					method: "ensureSession",
					invocation: { kind: "direct" },
					parameters: [{
						name: "workId",
						wire: "workId",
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
					id: "matrix-studio#studio/renameWork",
					service: "studio",
					namespace: "studio",
					method: "renameWork",
					invocation: { kind: "direct" },
					parameters: [{
						name: "workId",
						wire: "workId",
						source: "json",
						codec: stringCodec
					}, {
						name: "title",
						wire: "title",
						source: "json",
						codec: stringCodec
					}],
					cancellation: { parameter: "signal" },
					result: identity("matrix-studio#Work")
				},
				{
					id: "matrix-studio#studio/deleteWork",
					service: "studio",
					namespace: "studio",
					method: "deleteWork",
					invocation: { kind: "direct" },
					parameters: [{
						name: "workId",
						wire: "workId",
						source: "json",
						codec: stringCodec
					}],
					cancellation: { parameter: "signal" },
					result: stringCodec
				},
				{
					id: "matrix-studio#studio/acceptPatch",
					service: "studio",
					namespace: "studio",
					method: "acceptPatch",
					invocation: { kind: "direct" },
					parameters: [{
						name: "workId",
						wire: "workId",
						source: "json",
						codec: stringCodec
					}, {
						name: "patch",
						wire: "patch",
						source: "json",
						codec: patchCodec
					}],
					cancellation: { parameter: "signal" },
					result: identity("matrix-studio#AcceptOutcome")
				},
				{
					id: "matrix-studio#studio/completeTurn",
					service: "studio",
					namespace: "studio",
					method: "completeTurn",
					invocation: { kind: "direct" },
					parameters: [
						{
							name: "workId",
							wire: "workId",
							source: "json",
							codec: stringCodec
						},
						{
							name: "text",
							wire: "text",
							source: "json",
							codec: stringCodec
						},
						{
							name: "selection",
							wire: "selection",
							source: "json",
							codec: selectionCodec
						}
					],
					cancellation: { parameter: "signal" },
					result: identity("matrix-studio#TurnResult")
				},
				{
					id: "matrix-studio#studio/interpretTurn",
					service: "studio",
					namespace: "studio",
					method: "interpretTurn",
					invocation: { kind: "direct" },
					parameters: [{
						name: "payload",
						wire: "payload",
						source: "json",
						codec: stringCodec
					}],
					cancellation: { parameter: "signal" },
					result: identity("matrix-studio#TurnResult")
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
		* Commerce and office still carry the station names registered with the shell.
		* Closed domains do not show those names, and none of them can create a work.
		*/
		const domains = [
			{
				id: "media",
				enabled: true,
				stages: [],
				channels: ["wx", "xhs"]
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
			},
			{
				id: "stock",
				enabled: false,
				stages: [],
				channels: []
			}
		];
		//#endregion
		//#region src/shared/work.ts
		function createWorkId() {
			return globalThis.crypto.randomUUID();
		}
		//#endregion
		//#region src/shared/patch.ts
		function selectionFor(block) {
			return {
				blockId: block.id,
				quote: block.text,
				revision: block.revision
			};
		}
		/**
		* A selected block keeps only the first patch aimed at it.
		* With no selection every patch stays, and each one is still accepted on its own.
		*/
		function visiblePatches(selection, patches) {
			if (selection === void 0) return patches.map((patch) => ({ ...patch }));
			const match = patches.find((patch) => patch.blockId === selection.blockId);
			return match === void 0 ? [] : [{ ...match }];
		}
		//#endregion
		//#region src/shared/render.ts
		/** Place blocks into one channel's layout. Xiaohongshu has tags. WeChat has a digest. */
		function arrangeBlocks(channel, blocks) {
			const arranged = {
				cover: void 0,
				title: void 0,
				digest: void 0,
				paragraphs: [],
				tags: void 0
			};
			for (const block of blocks) if (block.kind === "cover" && arranged.cover === void 0) arranged.cover = block;
			else if (block.kind === "title" && arranged.title === void 0) arranged.title = block;
			else if (block.kind === "paragraph") arranged.paragraphs.push(block);
			else if (channel === "wx" && block.kind === "digest" && arranged.digest === void 0) arranged.digest = block;
			else if (channel === "xhs" && block.kind === "tags" && arranged.tags === void 0) arranged.tags = block;
			return arranged;
		}
		//#endregion
		//#region src/client/glyphs.tsx
		const PATH = {
			media: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M12 3.5 3.5 8 12 12.5 20.5 8 12 3.5z" }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M3.5 12 12 16.5 20.5 12" }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M3.5 16 12 20.5 20.5 16" })
			] }),
			commerce: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M6.5 8h11l-.8 11.2a1.5 1.5 0 0 1-1.5 1.3H8.8a1.5 1.5 0 0 1-1.5-1.3L6.5 8z" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M9 8V6.2A3 3 0 0 1 12 3.2 3 3 0 0 1 15 6.2V8" })] }),
			office: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("rect", {
					x: "3",
					y: "7",
					width: "18",
					height: "13",
					rx: "2"
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M8 7V5.5A1.5 1.5 0 0 1 9.5 4h5A1.5 1.5 0 0 1 16 5.5V7" }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M3 12.5h18" })
			] }),
			stock: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M4 19V5" }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M4 19h16" }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m7.5 14.5 3.2-4 2.6 2.4L19.5 7" })
			] }),
			xhs: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M6 4.5h9.5A2.5 2.5 0 0 1 18 7v12.5H8.5A2.5 2.5 0 0 0 6 22V4.5z" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M6 19.5A2.5 2.5 0 0 1 8.5 17H18" })] }),
			wx: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M6.2 17.6 4 20.2l.7-3.2A7.2 7.2 0 1 1 12.2 19a7.4 7.4 0 0 1-6-1.4z" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M9 11.2h.01M13.2 11.2h.01" })] }),
			config: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M4 7h3" }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M13 7h7" }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
					cx: "9",
					cy: "7",
					r: "2.15"
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M4 12h8" }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M18 12h2" }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
					cx: "15",
					cy: "12",
					r: "2.15"
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M4 17h2" }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M12 17h8" }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
					cx: "8",
					cy: "17",
					r: "2.15"
				})
			] }),
			discover: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
				cx: "12",
				cy: "12",
				r: "8.25"
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m14.8 9.2-1.2 4.4-4.4 1.2 1.2-4.4 4.4-1.2z" })] }),
			create: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M4 20h4l10.2-10.2a1.8 1.8 0 0 0-2.5-2.6L5.5 17.4 4 20z" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m13.2 6.8 2.6 2.6" })] }),
			plus: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M12 5v14" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M5 12h14" })] }),
			search: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
				cx: "11",
				cy: "11",
				r: "6.25"
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m16 16 4 4" })] }),
			pin: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M8 4.5h8l-1 5.2 2.2 2.3H6.8L9 9.7 8 4.5z" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M12 12v7.5" })] }),
			check: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
				cx: "12",
				cy: "12",
				r: "8.25"
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m8.2 12.2 2.6 2.6 5-5.2" })] }),
			alert: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
					cx: "12",
					cy: "12",
					r: "8.25"
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M12 8v4.5" }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M12 16.2h.01" })
			] }),
			file: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M7 3.5h6.8L19 8.8V20a1.5 1.5 0 0 1-1.5 1.5h-10A1.5 1.5 0 0 1 6 20V5A1.5 1.5 0 0 1 7.5 3.5H7z" }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M13.5 3.8V9H18.7" }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M9 13h6.5" }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M9 16.5h4.5" })
			] }),
			plug: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M8.5 7.5v4" }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M15.5 7.5v4" }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M7 11.5h10v1.8a5 5 0 0 1-10 0v-1.8z" }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M12 18.3V21" })
			] }),
			user: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
				cx: "12",
				cy: "8.2",
				r: "3.1"
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M5.6 19.4a6.4 6.4 0 0 1 12.8 0" })] })
		};
		function Glyph({ name, size = 15 }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				className: "matrix-studio-glyph",
				width: size,
				height: size,
				viewBox: "0 0 24 24",
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.75",
				strokeLinecap: "round",
				strokeLinejoin: "round",
				"aria-hidden": "true",
				children: PATH[name]
			});
		}
		//#endregion
		//#region src/client/canvas.tsx
		/**
		* Creation canvas. The note is a pure rendering of the work's blocks.
		* A patch stays beside its block until the user accepts or rejects it.
		*/
		function CreationCanvas({ t, work, title, actions, completeTurn, onAccept }) {
			const [boundId, setBoundId] = (0, react.useState)(work.id);
			const [selectedId, setSelectedId] = (0, react.useState)(void 0);
			const [draft, setDraft] = (0, react.useState)("");
			const [lines, setLines] = (0, react.useState)([]);
			const [pending, setPending] = (0, react.useState)([]);
			const [notice, setNotice] = (0, react.useState)(void 0);
			const [sending, setSending] = (0, react.useState)(false);
			if (work.id !== boundId) {
				setBoundId(work.id);
				setSelectedId(void 0);
				setDraft("");
				setLines([]);
				setPending([]);
				setNotice(void 0);
			}
			const arranged = arrangeBlocks(work.channel, work.blocks);
			const selectedBlock = selectedId === void 0 ? void 0 : work.blocks.find((block) => block.id === selectedId);
			const quote = selectedBlock === void 0 ? void 0 : selectionFor(selectedBlock);
			function choose(blockId) {
				if (!work.blocks.some((item) => item.id === blockId)) return;
				setSelectedId(blockId);
				setNotice(void 0);
			}
			function clearSelection() {
				setSelectedId(void 0);
			}
			async function send(event) {
				event.preventDefault();
				const text = draft.trim();
				if (text.length === 0 || sending) return;
				const attachment = quote;
				setSending(true);
				setNotice(void 0);
				setLines((current) => [...current, {
					role: "user",
					text,
					...attachment !== void 0 ? { selection: attachment } : {}
				}]);
				try {
					const result = await completeTurn(work.id, text, attachment);
					if (result.unavailable !== void 0) {
						setNotice(t("turnUnavailable"));
						return;
					}
					const shown = visiblePatches(attachment, result.patches);
					if (result.prose.trim().length > 0) setLines((current) => [...current, {
						role: "assistant",
						text: result.prose
					}]);
					if (shown.length === 0) return;
					setPending(shown);
					setDraft("");
				} catch {
					setNotice(t("turnFailed"));
				} finally {
					setSending(false);
				}
			}
			async function accept(patch) {
				if ((await onAccept(patch)).status !== "accepted") {
					setNotice(t("stalePatch"));
					return;
				}
				setPending((current) => current.filter((item) => item.blockId !== patch.blockId || item.baseRevision !== patch.baseRevision));
				setNotice(void 0);
			}
			function reject(patch) {
				setPending((current) => current.filter((item) => item !== patch));
				setNotice(void 0);
			}
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "matrix-studio-canvas",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("article", {
					className: "matrix-studio-sheet",
					"aria-label": t("draft"),
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "matrix-studio-sheet-head",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h2", { children: title }), actions]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Note, {
							t,
							work,
							arranged,
							selectedId: quote?.blockId,
							pending,
							onChoose: choose,
							onAccept: accept,
							onReject: reject
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "matrix-studio-evidence-block",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: t("evidence") }), work.evidence.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
								className: "matrix-studio-evidence",
								"aria-label": t("evidence"),
								children: work.evidence.map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Glyph, {
									name: "pin",
									size: 13
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: item.excerpt })] }, item.id))
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "matrix-studio-hint",
								children: t("noEvidence")
							})]
						})
					]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("form", {
					className: "matrix-studio-talk",
					"aria-label": t("talk"),
					onSubmit: (event) => {
						send(event);
					},
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "matrix-studio-hint",
							"data-bound-session": work.sessionId ?? "",
							children: work.sessionId === void 0 ? t("sessionMissing") : t("boundSession", { id: work.sessionId })
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "matrix-studio-transcript",
							"aria-label": t("transcript"),
							children: lines.map((line, index) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								"data-role": line.role,
								"data-block-id": line.selection?.blockId ?? "",
								"data-revision": line.selection !== void 0 ? String(line.selection.revision) : "",
								"data-quote": line.selection?.quote ?? "",
								children: line.text
							}, `${line.role}-${index}`))
						}),
						quote !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: "matrix-studio-quote",
							"data-selection": quote.blockId,
							"data-revision": quote.revision,
							"data-quote": quote.quote,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: quote.quote }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								onClick: clearSelection,
								children: t("clearSelection")
							})]
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "matrix-studio-hint",
							"data-selection": "none",
							children: t("noBlockSelected")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
							className: "matrix-studio-ask",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("askBlock") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("textarea", {
								"aria-label": t("askBlock"),
								placeholder: t("askPlaceholder"),
								rows: 3,
								value: draft,
								onChange: (event) => {
									setDraft(event.target.value);
								}
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "matrix-studio-actions",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "matrix-studio-primary",
								disabled: sending,
								children: t("sendTurn")
							})
						}),
						notice !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							role: "alert",
							className: "matrix-studio-alert",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: notice })
						}) : null
					]
				})]
			});
		}
		function Note({ t, work, arranged, selectedId, pending, onChoose, onAccept, onReject }) {
			const blocks = [
				arranged.cover,
				arranged.title,
				arranged.digest,
				...arranged.paragraphs,
				arranged.tags
			].filter((block) => block !== void 0);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "matrix-studio-note",
				"data-layout": work.channel,
				children: [
					arranged.cover !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "matrix-studio-cover",
						"data-kind": "cover",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(BlockView, {
							t,
							block: arranged.cover,
							selected: selectedId === arranged.cover.id,
							pending,
							onChoose,
							onAccept,
							onReject
						})
					}) : null,
					blocks.filter((block) => block.kind !== "cover").map((block) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(BlockView, {
						t,
						block,
						selected: selectedId === block.id,
						pending,
						onChoose,
						onAccept,
						onReject
					}, block.id)),
					blocks.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "matrix-studio-hint",
						children: t("noBlocks")
					}) : null
				]
			});
		}
		function BlockView({ t, block, selected, pending, onChoose, onAccept, onReject }) {
			const patch = pending.find((item) => item.blockId === block.id);
			const stale = patch !== void 0 && patch.baseRevision !== block.revision;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(block.kind === "title" ? "h3" : "div", {
				className: "matrix-studio-block-wrap",
				"data-kind": block.kind,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: "matrix-studio-block",
					"data-block-id": block.id,
					"data-kind": block.kind,
					"data-revision": block.revision,
					"aria-pressed": selected,
					"aria-label": block.text.length > 0 ? void 0 : t("emptyCover"),
					onClick: () => {
						onChoose(block.id);
					},
					children: block.text
				}), patch !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "matrix-studio-suggest",
					"data-suggest": block.id,
					"data-state": stale ? "stale" : "pending",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: patch.replacement }),
						stale ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "matrix-studio-hint",
							children: t("stalePatch")
						}) : null,
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: "matrix-studio-actions",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "matrix-studio-primary",
								"data-action": "accept",
								"data-block-id": block.id,
								onClick: () => {
									onAccept(patch);
								},
								children: t("acceptPatch")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								"data-action": "reject",
								"data-block-id": block.id,
								onClick: () => {
									onReject(patch);
								},
								children: t("rejectPatch")
							})]
						})
					]
				}) : null]
			});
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
		* Studio chrome. Colors come from the host alias tokens so light and dark
		* schemes stay intact. Narrow panels stack the work list above the page.
		*/
		const studioCss = `
.matrix-studio {
  --ms-accent-soft: color-mix(in srgb, var(--dsw-alias-link) 14%, transparent);
  --ms-track: color-mix(in srgb, var(--dsw-alias-label-primary) 6.5%, transparent);
  box-sizing: border-box;
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  align-items: stretch;
  gap: 0.8rem;
  min-width: 0;
  min-height: 0;
  height: 100%;
  overflow: auto;
  padding: 0.85rem 1rem 1rem;
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-primary);
  font-size: var(--dsh-content-font-size, 13px);
  line-height: 1.5;
}
.matrix-studio *,
.matrix-studio *::before,
.matrix-studio *::after {
  box-sizing: border-box;
}
[data-platform='darwin'] .matrix-studio-main {
  padding-top: var(--dsh-frame-top-clearance, 0px);
}
.matrix-studio[data-layout="split"] {
  overflow: hidden;
}
.matrix-studio button {
  appearance: none;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 0.4rem;
  margin: 0;
  padding: 0.35rem 0.7rem;
  font: inherit;
  line-height: 1.3;
  color: inherit;
  background: transparent;
  border: 0;
  border-radius: var(--dsw-radius-sm, 8px);
  cursor: pointer;
  transition: background-color 140ms ease, color 140ms ease, box-shadow 140ms ease;
}
.matrix-studio button:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}
.matrix-studio button:focus-visible,
.matrix-studio input:focus-visible,
.matrix-studio textarea:focus-visible {
  outline: 2px solid var(--dsw-alias-link);
  outline-offset: 2px;
}
.matrix-studio-glyph {
  display: block;
  flex: none;
}
.matrix-studio-bar {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.65rem 0.9rem;
  min-width: 0;
  padding-bottom: 0.15rem;
}
.matrix-studio-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.matrix-studio-logo {
  display: grid;
  place-items: center;
  width: 1.85rem;
  height: 1.85rem;
  border-radius: 0.6rem;
  color: var(--dsw-alias-label-on-color);
  background: var(--dsw-alias-button-info-fill);
  box-shadow: 0 1px 0 color-mix(in srgb, white 24%, transparent) inset;
}
.matrix-studio-domains,
.matrix-studio-sub {
  display: inline-flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.15rem;
  min-width: 0;
  padding: 0.2rem;
  border-radius: 999px;
  background: var(--ms-track);
}
.matrix-studio-sub {
  display: flex;
  width: 100%;
}
.matrix-studio-domains button,
.matrix-studio-sub button {
  border-radius: 999px;
  color: var(--dsw-alias-label-secondary);
  min-height: 1.9rem;
}
.matrix-studio-sub button {
  flex: 1 1 auto;
  justify-content: center;
}
.matrix-studio-domains button[data-enabled="false"]:not([aria-selected="true"]) {
  color: var(--dsw-alias-label-tertiary);
}
.matrix-studio-domains button[aria-selected="true"],
.matrix-studio-sub button[aria-selected="true"] {
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-3);
  box-shadow:
    0 1px 2px rgba(0, 0, 0, 0.14),
    0 0 0 0.5px var(--dsw-alias-border-l2);
}
.matrix-studio-domains button[aria-selected="true"]:hover,
.matrix-studio-sub button[aria-selected="true"]:hover {
  background: var(--dsw-alias-bg-layer-3);
}
.matrix-studio-domains button[aria-selected="true"] .matrix-studio-glyph {
  color: var(--dsw-alias-link);
}
.matrix-studio-sub button[data-channel="xhs"] .matrix-studio-glyph,
.matrix-studio-chip[data-channel="xhs"] .matrix-studio-glyph {
  color: var(--dsw-alias-state-error-primary);
}
.matrix-studio-sub button[data-channel="wx"] .matrix-studio-glyph,
.matrix-studio-chip[data-channel="wx"] .matrix-studio-glyph {
  color: var(--dsw-alias-state-success-primary);
}
.matrix-studio-muted {
  margin: 0;
  color: var(--dsw-alias-label-secondary);
}
.matrix-studio-hint,
.matrix-studio-note {
  margin: 0;
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  line-height: 1.5;
}
.matrix-studio-lead {
  margin: 0;
  color: var(--dsw-alias-label-secondary);
  line-height: 1.55;
}
.matrix-studio-kicker {
  margin: 0 0 0.15rem;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.06em;
  color: var(--dsw-alias-label-tertiary);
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
.matrix-studio-list,
.matrix-studio-desk,
.matrix-studio-soon {
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-lg, 16px);
  background: var(--dsw-alias-bg-layer-1);
}
.matrix-studio-list {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  min-width: 0;
  padding: 0.7rem;
}
.matrix-studio[data-layout="split"] .matrix-studio-list {
  flex: 0 0 18.25rem;
  width: 18.25rem;
  min-height: 0;
}
.matrix-studio-list-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 0.25rem;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  font-weight: 600;
}
.matrix-studio-count {
  min-width: 1.3rem;
  height: 1.3rem;
  padding: 0 0.35rem;
  display: inline-grid;
  place-items: center;
  border-radius: 999px;
  font-size: 11px;
  font-variant-numeric: tabular-nums;
  font-weight: 600;
  color: var(--dsw-alias-label-secondary);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
}
.matrix-studio-list-body {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  min-width: 0;
  min-height: 0;
}
.matrix-studio[data-layout="split"] .matrix-studio-list-body {
  flex: 1 1 auto;
  overflow: auto;
  scrollbar-width: thin;
  scrollbar-color: var(--dsw-alias-scrollbar-bg-l1) transparent;
}
.matrix-studio-list-body [role="list"] {
  display: flex;
  flex-direction: column;
  gap: 0.3rem;
}
.matrix-studio-work-row {
  display: flex;
  align-items: center;
  gap: 0.15rem;
  min-width: 0;
  border-radius: var(--dsw-radius-md, 12px);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 3.5%, transparent);
}
.matrix-studio-work-row:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}
.matrix-studio-work-row[data-current="true"] {
  background: var(--ms-accent-soft);
  box-shadow: inset 2.5px 0 0 var(--dsw-alias-link);
}
.matrix-studio-work-row[data-current="true"]:hover {
  background: color-mix(in srgb, var(--dsw-alias-link) 18%, transparent);
}
.matrix-studio button.matrix-studio-work {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  align-items: flex-start;
  justify-content: center;
  gap: 0.12rem;
  width: auto;
  min-width: 0;
  padding: 0.55rem 0.35rem 0.55rem 0.65rem;
  border-radius: var(--dsw-radius-md, 12px);
  text-align: start;
  background: transparent;
}
.matrix-studio-work-actions {
  display: flex;
  flex: none;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0.1rem;
  padding-right: 0.35rem;
}
.matrix-studio-work-actions button {
  min-height: 1.55rem;
  padding: 0.12rem 0.42rem;
  font-size: 12px;
  color: var(--dsw-alias-label-secondary);
}
.matrix-studio button.matrix-studio-danger {
  color: var(--dsw-alias-state-error-primary);
}
.matrix-studio-rename {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.35rem;
  min-width: 0;
  padding: 0.45rem;
  border-radius: var(--dsw-radius-md, 12px);
  background: var(--ms-accent-soft);
  box-shadow: inset 2.5px 0 0 var(--dsw-alias-link);
}
.matrix-studio-rename input {
  width: 100%;
  padding: 0.4rem 0.5rem;
  border-radius: var(--dsw-radius-sm, 8px);
  background: var(--dsw-alias-bg-base);
  box-shadow: inset 0 0 0 0.5px var(--dsw-alias-border-l2);
}
.matrix-studio-rename-actions {
  display: flex;
  justify-content: flex-end;
  gap: 0.25rem;
}
.matrix-studio-rename button {
  flex: none;
  min-height: 1.7rem;
  padding: 0.15rem 0.55rem;
  font-size: 12px;
}
.matrix-studio-work-title {
  display: flex;
  align-items: center;
  gap: 0.45rem;
  min-width: 0;
  max-width: 100%;
  font-weight: 600;
}
.matrix-studio-work-title > span:last-child {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.matrix-studio-work small {
  display: flex;
  flex-wrap: wrap;
  gap: 0.3rem;
  padding-left: 0.9rem;
  color: var(--dsw-alias-label-tertiary);
  font-size: 11px;
}
.matrix-studio-dot,
.matrix-studio-status::before {
  width: 0.45rem;
  height: 0.45rem;
  border-radius: 999px;
  background: var(--ms-status, var(--dsw-alias-label-tertiary));
  flex: none;
}
.matrix-studio-work[data-status="创作中"],
.matrix-studio-status[data-status="创作中"] { --ms-status: var(--dsw-alias-state-business-primary); }
.matrix-studio-work[data-status="待确认"],
.matrix-studio-status[data-status="待确认"] { --ms-status: var(--dsw-alias-state-warn-primary); }
.matrix-studio-work[data-status="已交付"],
.matrix-studio-status[data-status="已交付"] { --ms-status: var(--dsw-alias-state-success-primary); }
.matrix-studio-work[data-status="待复核"],
.matrix-studio-status[data-status="待复核"] { --ms-status: var(--dsw-alias-state-done-primary); }
.matrix-studio .matrix-studio-work:hover,
.matrix-studio .matrix-studio-work[aria-current="true"],
.matrix-studio .matrix-studio-work[aria-current="true"]:hover {
  background: transparent;
  box-shadow: none;
}
.matrix-studio-empty {
  display: flex;
  flex-direction: column;
  align-items: center;
  align-self: center;
  text-align: center;
  gap: 0.35rem;
  width: min(100%, 18rem);
  padding: 1.5rem 0.75rem 1rem;
}
.matrix-studio-empty .matrix-studio-muted {
  color: var(--dsw-alias-label-primary);
  font-weight: 600;
}
.matrix-studio-empty-mark,
.matrix-studio-soon-mark,
.matrix-studio-stat-icon {
  display: grid;
  place-items: center;
  flex: none;
  border-radius: 0.85rem;
}
.matrix-studio-empty-mark,
.matrix-studio-soon-mark {
  width: 3.15rem;
  height: 3.15rem;
  margin-bottom: 0.2rem;
  color: var(--dsw-alias-link);
  background: var(--ms-accent-soft);
}
.matrix-studio button.matrix-studio-primary {
  flex: none;
  color: var(--dsw-alias-label-on-color);
  background: var(--dsw-alias-button-info-fill);
  font-weight: 600;
  white-space: nowrap;
  border-radius: 999px;
  box-shadow: inset 0 1px 0 color-mix(in srgb, white 24%, transparent);
}
.matrix-studio button.matrix-studio-primary:hover {
  color: var(--dsw-alias-label-on-color);
  background: var(--dsw-alias-button-info-hover);
}
.matrix-studio button.matrix-studio-new {
  width: 100%;
  min-height: 2.2rem;
  margin-top: auto;
}
.matrix-studio-desk {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  min-width: 0;
  min-height: 16rem;
  padding: 0.35rem 0.9rem 0.95rem;
}
.matrix-studio[data-layout="split"] .matrix-studio-desk {
  min-height: 0;
  overflow: auto;
  scrollbar-width: thin;
  scrollbar-color: var(--dsw-alias-scrollbar-bg-l1) transparent;
}
.matrix-studio-pages {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-end;
  gap: 0.15rem;
  position: sticky;
  top: 0;
  z-index: 1;
  margin: 0 -0.35rem;
  padding: 0.35rem 0.35rem 0;
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
  background: var(--dsw-alias-bg-layer-1);
}
.matrix-studio-pages button {
  border-radius: var(--dsw-radius-sm, 8px) var(--dsw-radius-sm, 8px) 0 0;
  margin-bottom: -0.5px;
  padding: 0.55rem 0.75rem 0.6rem;
  border-bottom: 2px solid transparent;
  color: var(--dsw-alias-label-secondary);
}
.matrix-studio-pages button[aria-selected="true"] {
  color: var(--dsw-alias-label-primary);
  background: transparent;
  border-bottom-color: var(--dsw-alias-link);
}
.matrix-studio-pages button[aria-selected="true"] .matrix-studio-glyph {
  color: var(--dsw-alias-link);
}
.matrix-studio-pages button[aria-selected="true"]:hover {
  background: transparent;
}
.matrix-studio-page {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  gap: 0.85rem;
  min-height: 0;
  padding-top: 0.95rem;
}
.matrix-studio-page > .matrix-studio-empty {
  flex: 1 1 auto;
  justify-content: center;
}
.matrix-studio-stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(13.5rem, 1fr));
  gap: 0.7rem;
}
.matrix-studio-stat {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  margin: 0;
  padding: 0.85rem 0.9rem 0.95rem;
  border-radius: var(--dsw-radius-md, 12px);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background:
    linear-gradient(180deg, color-mix(in srgb, var(--dsw-alias-label-primary) 3%, transparent), transparent 42%),
    var(--dsw-alias-bg-base);
}
.matrix-studio-stat[data-state="unavailable"] {
  background:
    linear-gradient(180deg, color-mix(in srgb, var(--dsw-alias-state-warn-primary) 10%, transparent), transparent 46%),
    var(--dsw-alias-bg-base);
}
.matrix-studio-stat header {
  display: flex;
  align-items: center;
  gap: 0.5rem;
  font-weight: 600;
}
.matrix-studio-stat p {
  margin: 0;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 1.55;
}
.matrix-studio-stat-icon {
  width: 1.85rem;
  height: 1.85rem;
  color: var(--dsw-alias-label-secondary);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);
}
.matrix-studio-stat[data-state="unavailable"] .matrix-studio-stat-icon {
  color: var(--dsw-alias-state-warn-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 14%, transparent);
}
.matrix-studio-badge {
  margin-left: auto;
  padding: 0.1rem 0.45rem;
  border-radius: 999px;
  font-size: 11px;
  font-weight: 600;
  line-height: 1.4;
  color: var(--dsw-alias-state-warn-label);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 16%, transparent);
}
.matrix-studio-search {
  display: flex;
  align-items: center;
  gap: 0.35rem;
  min-width: 0;
  padding: 0.22rem 0.22rem 0.22rem 0.7rem;
  border-radius: 999px;
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
  transition: border-color 140ms ease, box-shadow 140ms ease;
}
.matrix-studio-search:focus-within {
  border-color: color-mix(in srgb, var(--dsw-alias-link) 55%, var(--dsw-alias-border-l2));
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-link) 18%, transparent);
}
.matrix-studio-search > .matrix-studio-glyph {
  color: var(--dsw-alias-label-tertiary);
}
.matrix-studio input {
  flex: 1 1 auto;
  width: auto;
  min-width: 0;
  margin: 0;
  padding: 0.4rem 0.15rem;
  font: inherit;
  color: var(--dsw-alias-label-primary);
  background: transparent;
  border: 0;
  border-radius: 0;
}
.matrix-studio input::placeholder {
  color: var(--dsw-alias-label-tertiary);
}
.matrix-studio-search input:focus-visible {
  outline: none;
}
.matrix-studio-result {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.65rem;
  min-width: 0;
  padding: 0.9rem 0.95rem;
  border-radius: var(--dsw-radius-md, 12px);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
}
.matrix-studio-result-head {
  display: flex;
  align-items: flex-start;
  gap: 0.45rem;
  font-weight: 600;
  line-height: 1.45;
}
.matrix-studio-result-head .matrix-studio-glyph {
  margin-top: 0.15rem;
  color: var(--dsw-alias-link);
}
.matrix-studio [data-adapter="unavailable"] {
  margin: 0;
  padding: 0.55rem 0.7rem;
  border-radius: var(--dsw-radius-sm, 8px);
  border: 0.5px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 32%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 9%, transparent);
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
  line-height: 1.5;
}
.matrix-studio-kept {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  margin: 0;
  padding: 0.35rem 0.7rem;
  border-radius: 999px;
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 16%, transparent);
}
.matrix-studio-kept .matrix-studio-glyph {
  color: var(--dsw-alias-state-success-primary);
}
.matrix-studio-canvas {
  display: grid;
  grid-template-columns: minmax(0, 1.15fr) minmax(16rem, 0.85fr);
  gap: 0.85rem;
  align-items: start;
  min-width: 0;
}
.matrix-studio[data-layout="stack"] .matrix-studio-canvas {
  grid-template-columns: minmax(0, 1fr);
}
.matrix-studio-note {
  display: flex;
  flex-direction: column;
  gap: 0.45rem;
  min-width: 0;
}
.matrix-studio-cover {
  min-height: 6.5rem;
  padding: 0.45rem;
  border-radius: var(--dsw-radius-md, 12px);
  background:
    linear-gradient(145deg, var(--ms-accent-soft), transparent 62%),
    color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);
}
.matrix-studio-block-wrap {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  min-width: 0;
  margin: 0;
  font: inherit;
}
.matrix-studio-block-wrap[data-kind="title"] .matrix-studio-block {
  font-size: 1.05rem;
  font-weight: 600;
}
.matrix-studio-block {
  justify-content: flex-start;
  width: 100%;
  padding: 0.4rem 0.55rem;
  text-align: left;
  white-space: pre-wrap;
}
.matrix-studio-block[aria-pressed="true"] {
  background: var(--ms-accent-soft);
  box-shadow: inset 2px 0 0 var(--dsw-alias-link);
}
.matrix-studio-suggest {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.4rem;
  margin: 0;
  padding: 0.55rem 0.65rem;
  border-radius: var(--dsw-radius-sm, 8px);
  background: color-mix(in srgb, var(--dsw-alias-link) 12%, transparent);
}
.matrix-studio-suggest p {
  margin: 0;
}
.matrix-studio-suggest[data-state="stale"] {
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 14%, transparent);
}
.matrix-studio-talk {
  display: flex;
  flex-direction: column;
  gap: 0.65rem;
  min-width: 0;
  padding: 0.9rem;
  border-radius: var(--dsw-radius-md, 12px);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
}
.matrix-studio-transcript {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}
.matrix-studio-transcript p {
  margin: 0;
  padding: 0.5rem 0.65rem;
  border-radius: var(--dsw-radius-sm, 8px);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 5%, transparent);
}
.matrix-studio-transcript p[data-role="assistant"] {
  background: var(--ms-accent-soft);
}
.matrix-studio-quote {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 0.5rem;
  padding: 0.25rem 0.35rem 0.25rem 0.7rem;
  border-radius: 999px;
  background: var(--ms-accent-soft);
}
.matrix-studio-quote > span {
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.matrix-studio-ask {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  min-width: 0;
}
.matrix-studio-ask > span {
  font-size: 12px;
  font-weight: 600;
  color: var(--dsw-alias-label-secondary);
}
.matrix-studio textarea {
  width: 100%;
  min-width: 0;
  margin: 0;
  padding: 0.55rem 0.7rem;
  font: inherit;
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-base);
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-sm, 8px);
  resize: vertical;
}
.matrix-studio textarea::placeholder {
  color: var(--dsw-alias-label-tertiary);
}
.matrix-studio-actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}
.matrix-studio-sheet {
  display: flex;
  flex-direction: column;
  gap: 0.75rem;
  padding: 1rem 1.05rem 1.05rem;
  border-radius: var(--dsw-radius-md, 12px);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background:
    linear-gradient(180deg, var(--ms-accent-soft), transparent 2.6rem),
    var(--dsw-alias-bg-base);
}
.matrix-studio-sheet h2,
.matrix-studio-sheet h3 {
  margin: 0;
  font: inherit;
}
.matrix-studio-sheet h2 {
  font-size: 1.2rem;
  font-weight: 600;
  letter-spacing: -0.02em;
  line-height: 1.35;
}
.matrix-studio-sheet-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  justify-content: flex-start;
  gap: 0.35rem 0.85rem;
}
.matrix-studio-sheet-head h2 {
  flex: 0 1 auto;
  min-width: 0;
}
.matrix-studio-sheet-head .matrix-studio-work-actions {
  padding-right: 0;
}
.matrix-studio-sheet h3 {
  font-size: 12px;
  font-weight: 600;
  color: var(--dsw-alias-label-secondary);
}
.matrix-studio-meta {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem;
}
.matrix-studio-chip,
.matrix-studio-status {
  display: inline-flex;
  align-items: center;
  gap: 0.35rem;
  padding: 0.16rem 0.55rem;
  border-radius: 999px;
  font-size: 12px;
  line-height: 1.4;
}
.matrix-studio-chip {
  color: var(--dsw-alias-label-secondary);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);
}
.matrix-studio-status {
  padding-left: 0.45rem;
  color: var(--dsw-alias-label-primary);
  background: color-mix(in srgb, var(--ms-status, var(--dsw-alias-label-tertiary)) 14%, transparent);
}
.matrix-studio-evidence-block {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}
.matrix-studio-evidence {
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  margin: 0;
  padding: 0;
}
.matrix-studio-evidence li {
  display: flex;
  align-items: flex-start;
  gap: 0.45rem;
  padding: 0.55rem 0.7rem;
  border-radius: var(--dsw-radius-sm, 8px);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 4.5%, transparent);
}
.matrix-studio-evidence .matrix-studio-glyph {
  margin-top: 0.15rem;
  color: var(--dsw-alias-link);
}
.matrix-studio-note {
  max-width: 40rem;
}
.matrix-studio-soon {
  display: flex;
  flex: 1 1 auto;
  align-items: center;
  justify-content: center;
  min-height: 12rem;
  overflow: auto;
  padding: 1.15rem 1.2rem 1.25rem;
}
.matrix-studio-soon-hero {
  display: flex;
  align-items: center;
  gap: 0.85rem;
}
.matrix-studio-soon-title {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
}
.matrix-studio-soon-hero .matrix-studio-soon-mark {
  margin-bottom: 0;
}
.matrix-studio-alert {
  display: flex;
  align-items: flex-start;
  gap: 0.4rem;
  margin: 0;
  padding: 0.55rem 0.65rem;
  border-radius: var(--dsw-radius-sm, 8px);
  border: 0.5px solid color-mix(in srgb, var(--dsw-alias-state-warn-primary) 35%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 12%, var(--dsw-alias-bg-base));
  color: var(--dsw-alias-label-primary);
}
.matrix-studio-alert .matrix-studio-glyph {
  margin-top: 0.15rem;
  color: var(--dsw-alias-state-warn-primary);
}
.matrix-studio-skeletons {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
}
.matrix-studio-skeletons span {
  display: block;
  height: 2.7rem;
  border-radius: var(--dsw-radius-md, 12px);
  background: linear-gradient(
    90deg,
    var(--dsw-alias-bg-skeleton) 0%,
    color-mix(in srgb, var(--dsw-alias-label-primary) 8%, var(--dsw-alias-bg-skeleton)) 45%,
    var(--dsw-alias-bg-skeleton) 100%
  );
  background-size: 200% 100%;
  animation: matrix-studio-shimmer 1.15s ease-in-out infinite;
}
@keyframes matrix-studio-in {
  from { opacity: 0; transform: translateY(4px); }
  to { opacity: 1; transform: none; }
}
.matrix-studio-page {
  animation: matrix-studio-in 180ms ease;
}
@keyframes matrix-studio-shimmer {
  from { background-position: 100% 0; }
  to { background-position: -100% 0; }
}
@media (prefers-reduced-motion: reduce) {
  .matrix-studio,
  .matrix-studio * {
    animation: none !important;
    transition: none !important;
  }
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
			office: "domainOffice",
			stock: "domainStock"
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
		const DOMAIN_GLYPH = {
			media: "media",
			commerce: "commerce",
			office: "office",
			stock: "stock"
		};
		const CHANNEL_GLYPH = {
			xhs: "xhs",
			wx: "wx"
		};
		const PAGE_GLYPH = {
			config: "config",
			discover: "discover",
			create: "create"
		};
		const STATUS_LABEL = {
			创作中: "statusDrafting",
			待确认: "statusPending",
			已交付: "statusDelivered",
			待复核: "statusReview"
		};
		/** Centre page. The slot passes locale `t` and the remote methods; a session id is not required. */
		function StudioMain({ t, listWorks, createWork, ensureSession, addEvidence, renameWork, deleteWork, acceptPatch, completeTurn, callAdapter }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Studio, {
				t,
				api: (0, react.useMemo)(() => ({
					listWorks,
					createWork,
					ensureSession,
					addEvidence,
					renameWork,
					deleteWork,
					acceptPatch,
					completeTurn,
					callAdapter
				}), [
					listWorks,
					createWork,
					ensureSession,
					addEvidence,
					renameWork,
					deleteWork,
					acceptPatch,
					completeTurn,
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
			const [editingId, setEditingId] = (0, react.useState)(void 0);
			const [draftTitle, setDraftTitle] = (0, react.useState)("");
			const [confirmId, setConfirmId] = (0, react.useState)(void 0);
			const busy = (0, react.useRef)(false);
			const domain = domains.find((item) => item.id === domainId);
			const visible = works.filter((work) => work.channel === channel);
			const selected = visible.find((work) => work.id === selectedId);
			const unboundId = page === "create" && selected !== void 0 && selected.sessionId === void 0 ? selected.id : void 0;
			(0, react.useEffect)(() => {
				if (unboundId === void 0) return;
				let cancel = false;
				api.ensureSession(unboundId).then((next) => {
					if (cancel || next.sessionId === void 0) return;
					const bound = next.sessionId;
					setWorks((current) => current.map((item) => item.id === next.id && item.sessionId === void 0 ? {
						...item,
						sessionId: bound
					} : item));
				}, () => {
					if (!cancel) setNotice(t("sessionMissing"));
				});
				return () => {
					cancel = true;
				};
			}, [
				api,
				unboundId,
				t
			]);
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
					setEditingId(void 0);
					setConfirmId(void 0);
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
				setEditingId(void 0);
				setConfirmId(void 0);
				setSelectedId((current) => {
					return works.find((item) => item.id === current)?.channel === next ? current : void 0;
				});
			}
			function chooseDomain(next) {
				setDomainId(next);
				setEditingId(void 0);
				setConfirmId(void 0);
			}
			function selectWork(id) {
				if (editingId !== void 0 && editingId !== id) setEditingId(void 0);
				if (confirmId !== void 0 && confirmId !== id) setConfirmId(void 0);
				setSelectedId(id);
			}
			function beginEdit(work) {
				setNotice(void 0);
				setConfirmId(void 0);
				setSelectedId(work.id);
				if (editingId === work.id) return;
				setDraftTitle(work.title);
				setEditingId(work.id);
			}
			function cancelEdit() {
				setEditingId(void 0);
				setDraftTitle("");
			}
			async function saveTitle() {
				if (editingId === void 0 || busy.current) return;
				busy.current = true;
				setNotice(void 0);
				try {
					const work = await api.renameWork(editingId, draftTitle);
					setWorks((current) => current.map((item) => item.id === work.id ? work : item));
					setEditingId(void 0);
					setDraftTitle("");
				} catch {
					setNotice(t("renameFailed"));
				} finally {
					busy.current = false;
				}
			}
			function askDelete(work) {
				setNotice(void 0);
				setEditingId(void 0);
				setSelectedId(work.id);
				setConfirmId(work.id);
			}
			function cancelDelete() {
				setConfirmId(void 0);
			}
			async function confirmDelete(id) {
				if (busy.current) return;
				busy.current = true;
				setNotice(void 0);
				try {
					await api.deleteWork(id);
					setWorks((current) => current.filter((item) => item.id !== id));
					setSelectedId((current) => current === id ? void 0 : current);
					setConfirmId(void 0);
					setEditingId((current) => current === id ? void 0 : current);
				} catch {
					setNotice(t("deleteFailed"));
				} finally {
					busy.current = false;
				}
			}
			async function acceptBlock(workId, patch) {
				const outcome = await api.acceptPatch(workId, patch);
				if (outcome.status === "accepted") setWorks((current) => current.map((item) => item.id === outcome.work.id ? outcome.work : item));
				return outcome;
			}
			const workControls = {
				editingId,
				draftTitle,
				confirmId,
				onDraftTitle: setDraftTitle,
				onEdit: beginEdit,
				onSaveTitle: () => {
					saveTitle();
				},
				onCancelEdit: cancelEdit,
				onAskDelete: askDelete,
				onConfirmDelete: (id) => {
					confirmDelete(id);
				},
				onCancelDelete: cancelDelete
			};
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				ref: rootRef,
				className: host === "main" ? "matrix-studio matrix-studio-main" : "matrix-studio",
				"data-studio": "shell",
				"data-layout": layout,
				"data-domain": activeDomain.id,
				"data-session": "none",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "matrix-studio-bar",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: "matrix-studio-brand",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "matrix-studio-logo",
							"aria-hidden": "true",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(StudioIcon, { size: 15 })
						}), t("panel")]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "matrix-studio-domains",
						role: "tablist",
						"aria-label": t("panel"),
						children: domains.map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							role: "tab",
							"data-enabled": item.enabled ? "true" : "false",
							"aria-selected": item.id === activeDomain.id,
							onClick: () => {
								chooseDomain(item.id);
							},
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Glyph, { name: DOMAIN_GLYPH[item.id] }), t(DOMAIN_LABEL[item.id])]
						}, item.id))
					})]
				}), activeDomain.enabled ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(EnabledDomain, {
					t,
					api,
					channel,
					page,
					visible,
					selected,
					selectedId,
					channels: activeDomain.channels,
					loading,
					errors,
					notice,
					onChannel: chooseChannel,
					onPage: setPage,
					onSelect: selectWork,
					onCreate: () => {
						create();
					},
					onKeep: keepEvidence,
					onAccept: acceptBlock,
					controls: workControls
				}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("section", {
					className: "matrix-studio-soon",
					"data-domain-state": "soon",
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "matrix-studio-soon-hero",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "matrix-studio-soon-mark",
							"aria-hidden": "true",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Glyph, {
								name: DOMAIN_GLYPH[activeDomain.id],
								size: 22
							})
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "matrix-studio-soon-title",
							children: t("comingSoon")
						})]
					})
				})]
			});
		}
		function EnabledDomain(props) {
			const { t, channel, page, visible, selected, loading, errors, notice } = props;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "matrix-studio-split",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "matrix-studio-list",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
							className: "matrix-studio-sub",
							role: "tablist",
							"aria-label": t("channels"),
							children: props.channels.map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								role: "tab",
								"data-channel": item,
								"aria-selected": item === channel,
								onClick: () => {
									props.onChannel(item);
								},
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Glyph, { name: CHANNEL_GLYPH[item] }), t(CHANNEL_LABEL[item])]
							}, item))
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "matrix-studio-list-head",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("works") }), loading ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "matrix-studio-count",
								children: visible.length
							})]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "matrix-studio-list-body",
							children: [
								loading ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "matrix-studio-muted",
									children: t("loading")
								}) : null,
								loading ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "matrix-studio-skeletons",
									"aria-hidden": "true",
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {})
									]
								}) : null,
								errors.map((error) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Alert, { children: t("corruptWork", { id: error.id }) }, error.id)),
								notice !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Alert, { children: notice }) : null,
								!loading && visible.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "matrix-studio-empty",
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "matrix-studio-empty-mark",
											"aria-hidden": "true",
											children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Glyph, {
												name: "file",
												size: 20
											})
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
											className: "matrix-studio-muted",
											"data-empty": "works",
											children: t("emptyWorks")
										}),
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
											className: "matrix-studio-hint",
											children: t("emptyWorksHint")
										})
									]
								}) : null,
								visible.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									role: "list",
									"aria-label": t("works"),
									children: visible.map((work) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(WorkRow, {
										t,
										work,
										selected: work.id === props.selectedId,
										controls: props.controls,
										onSelect: () => {
											props.onSelect(work.id);
										}
									}, work.id))
								}) : null
							]
						}),
						loading ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "matrix-studio-primary matrix-studio-new",
							onClick: props.onCreate,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Glyph, { name: "plus" }), t("newWork")]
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
						].map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							role: "tab",
							"data-page-tab": item,
							"aria-selected": item === page,
							onClick: () => {
								props.onPage(item);
							},
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Glyph, { name: PAGE_GLYPH[item] }), t(PAGE_LABEL[item])]
						}, item))
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PageBody, {
						t,
						api: props.api,
						channel,
						page,
						selected,
						controls: props.controls,
						onKeep: props.onKeep,
						onAccept: props.onAccept
					})]
				})]
			});
		}
		function PageBody({ t, api, channel, page, selected, controls, onKeep, onAccept }) {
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
				api,
				selected,
				controls,
				onAccept
			});
		}
		function WorkRow({ t, work, selected, controls, onSelect }) {
			const editing = controls.editingId === work.id;
			const title = work.title.length > 0 ? work.title : t("untitled");
			if (editing) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("form", {
				role: "listitem",
				className: "matrix-studio-rename",
				"data-editing": work.id,
				onSubmit: (event) => {
					event.preventDefault();
					controls.onSaveTitle();
				},
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
					"aria-label": t("workTitle"),
					placeholder: t("untitled"),
					maxLength: 80,
					value: controls.draftTitle,
					autoFocus: true,
					onChange: (event) => {
						controls.onDraftTitle(event.target.value);
					},
					onKeyDown: (event) => {
						if (event.key === "Escape") {
							event.preventDefault();
							controls.onCancelEdit();
						}
					}
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: "matrix-studio-rename-actions",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "submit",
						className: "matrix-studio-primary",
						"data-action": "save-title",
						children: t("saveEdit")
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						"data-action": "cancel-edit",
						onClick: controls.onCancelEdit,
						children: t("cancelEdit")
					})]
				})]
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				role: "listitem",
				className: "matrix-studio-work-row",
				"data-current": selected ? "true" : "false",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "matrix-studio-work",
					"data-work-id": work.id,
					"data-status": work.status,
					"aria-current": selected ? "true" : void 0,
					onClick: onSelect,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: "matrix-studio-work-title",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "matrix-studio-dot",
							"aria-hidden": "true"
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: title })]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("small", { children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t(STATUS_LABEL[work.status]) }),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							"aria-hidden": "true",
							children: "·"
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t(CHANNEL_LABEL[work.channel]) })
					] })]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(WorkActions, {
					t,
					work,
					controls
				})]
			});
		}
		function WorkActions({ t, work, controls }) {
			if (controls.confirmId === work.id) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "matrix-studio-work-actions",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: "matrix-studio-danger",
					"data-action": "confirm-delete",
					onClick: () => {
						controls.onConfirmDelete(work.id);
					},
					children: t("confirmDelete")
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					"data-action": "cancel-delete",
					onClick: controls.onCancelDelete,
					children: t("cancelEdit")
				})]
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "matrix-studio-work-actions",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					"data-action": "edit",
					onClick: () => {
						controls.onEdit(work);
					},
					children: t("editWork")
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					className: "matrix-studio-danger",
					"data-action": "delete",
					onClick: () => {
						controls.onAskDelete(work);
					},
					children: t("deleteWork")
				})]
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
				className: "matrix-studio-page",
				"data-page": "config",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: "matrix-studio-lead",
					children: t("configLead")
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "matrix-studio-stats",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(StatusCard, {
						t,
						glyph: "plug",
						label: t("install"),
						outcome: install
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(StatusCard, {
						t,
						glyph: "user",
						label: t("login"),
						outcome: login
					})]
				})]
			});
		}
		function StatusCard({ t, glyph, label, outcome }) {
			const state = outcome?.status ?? "pending";
			const detail = outcome === void 0 ? t("loading") : outcome.status === "unavailable" ? t("unavailable") : outcome.reason ?? "";
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("article", {
				className: "matrix-studio-stat",
				"data-state": state,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", { children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "matrix-studio-stat-icon",
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Glyph, { name: glyph })
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: label }),
					outcome?.status === "unavailable" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "matrix-studio-badge",
						children: t("unavailableShort")
					}) : null
				] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: detail })]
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
				className: "matrix-studio-page",
				"data-page": "discover",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "matrix-studio-lead",
						children: t("discoverLead")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("form", {
						className: "matrix-studio-search",
						onSubmit: (event) => {
							onSubmit(event);
						},
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Glyph, { name: "search" }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
								"aria-label": t("searchQuery"),
								placeholder: t("searchQuery"),
								value: query,
								onChange: (event) => {
									setQuery(event.target.value);
								}
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "submit",
								className: "matrix-studio-primary",
								children: t("search")
							})
						]
					}),
					pending !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("article", {
						className: "matrix-studio-result",
						"data-search-result": pending.excerpt,
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "matrix-studio-result-head",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Glyph, {
									name: "search",
									size: 14
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", { children: pending.excerpt })]
							}),
							result?.status === "unavailable" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								"data-adapter": "unavailable",
								children: t("unavailable")
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "matrix-studio-hint",
								children: t("searchKeptLead")
							})] }) : null,
							kept ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
								className: "matrix-studio-kept",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Glyph, {
									name: "check",
									size: 14
								}), t("keptEvidence")]
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
								type: "button",
								className: "matrix-studio-primary",
								onClick: () => {
									keep();
								},
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Glyph, {
									name: "pin",
									size: 14
								}), t("keepEvidence")]
							}),
							keepNotice !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Alert, { children: keepNotice }) : null
						]
					}) : null
				]
			});
		}
		function CreatePage({ t, api, selected, controls, onAccept }) {
			const editing = selected !== void 0 && controls.editingId === selected.id;
			const draft = controls.draftTitle.trim();
			const title = selected === void 0 ? "" : editing ? draft.length > 0 ? draft : t("untitled") : selected.title.length > 0 ? selected.title : t("untitled");
			if (selected === void 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("section", {
				className: "matrix-studio-page",
				"data-page": "create",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "matrix-studio-empty",
					children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "matrix-studio-empty-mark",
							"aria-hidden": "true",
							children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Glyph, {
								name: "create",
								size: 20
							})
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "matrix-studio-muted",
							children: t("noSelection")
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "matrix-studio-hint",
							children: t("createLead")
						})
					]
				})
			});
			const work = selected;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: "matrix-studio-page",
				"data-page": "create",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "matrix-studio-meta",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: "matrix-studio-chip",
						"data-channel": work.channel,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Glyph, {
							name: CHANNEL_GLYPH[work.channel],
							size: 13
						}), t(CHANNEL_LABEL[work.channel])]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "matrix-studio-status",
						"data-status": work.status,
						children: t(STATUS_LABEL[work.status])
					})]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CreationCanvas, {
					t,
					work,
					title,
					actions: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(WorkActions, {
						t,
						work,
						controls
					}),
					completeTurn: api.completeTurn,
					onAccept: (patch) => onAccept(work.id, patch)
				})]
			});
		}
		function Alert({ children }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
				role: "alert",
				className: "matrix-studio-alert",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Glyph, {
					name: "alert",
					size: 14
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children })]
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
					ensureSession: (workId) => unwrap(studioCtx.remote.studio.ensureSession(workId)),
					addEvidence: (workId, evidence) => unwrap(studioCtx.remote.studio.addEvidence(workId, evidence)),
					renameWork: (workId, title) => unwrap(studioCtx.remote.studio.renameWork(workId, title)),
					deleteWork: async (workId) => {
						await unwrap(studioCtx.remote.studio.deleteWork(workId));
					},
					acceptPatch: (workId, patch) => unwrap(studioCtx.remote.studio.acceptPatch(workId, patch)),
					completeTurn: (workId, text, selection) => unwrap(studioCtx.remote.studio.completeTurn(workId, text, selection ?? null)),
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