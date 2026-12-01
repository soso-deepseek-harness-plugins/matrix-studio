window.__ModuleLoader__.load({
	id: "matrix-studio",
	factory: (require) => {
		var module = { exports: {} };
		var exports = module.exports;
		Object.defineProperty(exports, Symbol.toStringTag, { value: "Module" });
		let react_jsx_runtime = require("react/jsx-runtime");
		let react = require("react");
		//#region src/shell/Icon.tsx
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
		//#region src/shell/locales.ts
		/** Studio copy. Chinese is the source of truth; English covers the same keys. */
		const zh = {
			panel: "矩阵工坊",
			emptyWorks: "还没有作品",
			emptyWorksHint: "点「新作品」开始写这一渠道。",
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
			catalog: "目录",
			expand: "展开",
			collapse: "收起",
			backToWorks: "作品",
			workStatus: "状态",
			statusFilter: "按状态筛选",
			emptyStatus: "这个状态还没有作品",
			emptyStatusHint: "再点一次状态卡，回到本渠道的全部作品。",
			configLead: "配置属于这个渠道，不会写进作品状态。",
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
			evidence: "证据",
			noEvidence: "这篇还没有留下证据。",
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
			pageCreate: "创作",
			pageBoard: "数据看板",
			statusDrafting: "创作中",
			statusPending: "待确认",
			statusDelivered: "已交付",
			statusReview: "待复核",
			install: "安装状态",
			login: "登录状态",
			installed: "已安装",
			notInstalled: "未安装",
			loggedIn: "已登录",
			loggedOut: "未登录",
			nickname: "昵称",
			installAction: "安装",
			installNeedsRuntime: "安装没有完成，缺少{runtime}",
			loginAction: "扫码登录",
			logoutAction: "退出",
			loginAgain: "重新登录",
			loginTimeout: "登录超时。可以重新登录。",
			qrAlt: "登录二维码",
			failureCaptcha: "遇到验证码或安全验证，已停止。",
			failureLoggedOut: "登录已失效。请回到配置页登录。",
			openConfig: "去配置页",
			deliver: "交付",
			confirmSubmit: "确认提交",
			deliverNeedsClean: "还有未接受的修改，先接受或放弃后再交付。",
			publishReady: "已填到发布页，尚未提交。",
			publishAccount: "账号",
			publishBody: "正文",
			reviewStopped: "已提交但没有成功信号。这篇进入待复核，不会自动重试。",
			appId: "AppID",
			appSecret: "AppSecret",
			accountSection: "账号",
			credentialHint: "留空不会覆盖已保存的密钥。要去掉 AppID 和 AppSecret，先点清空再保存。",
			credentialPair: "AppID 和 AppSecret 要成对填写。只更换密钥时，不用重填 AppID。",
			wxConfigLead: "上面是当前公众号。名称、密钥和草稿默认跟着这个号。下面的小程序是整个 profile 一份。",
			wxConfigEmpty: "还没有公众号。",
			wxConfigEmptyHint: "名称、AppID、AppSecret 和草稿默认都跟着账号。密钥在添加账号时填写，这一页不再重复要一遍。",
			accountIdentityHint: "密钥在添加这个号时已经保存，这里只显示末四位。要换密钥再点更换。要去掉这个号，用移除。",
			draftAccountHint: "只用于这个号的草稿箱。添加账号时不填这些。",
			replaceSecret: "更换密钥",
			replaceAppId: "更换 AppID",
			secretKeep: "留空并保存，则继续用现在的密钥。",
			addAccountHint: "AppID 和 AppSecret 在这里填写。草稿默认等账号加上后，再到配置页写。",
			clearCredentials: "清空",
			undoClear: "取消清空",
			clearCredentialsPending: "保存后会去掉已保存的 AppID 和 AppSecret。",
			clearMiniPending: "保存后会去掉已保存的小程序 AppID 和 AppSecret。",
			fansOnlyNeedsComment: "先开启留言",
			saveCredentials: "保存",
			saveAccount: "保存账号",
			saveMini: "保存小程序",
			appIdMasked: "AppID · {mask}",
			secretMasked: "AppSecret 只写 · {mask}",
			probeOk: "可以写入草稿箱",
			probeCredentials: "密钥不正确。请核对 AppID 和 AppSecret。",
			probePermission: "这个账号不能写草稿。",
			probeWhitelist: "请到公众平台检查 IP 白名单。",
			probePlatform: "{detail}",
			probeNetwork: "没有连上微信接口。",
			probeUnconfigured: "还没有保存 AppID 和 AppSecret。",
			writeDraft: "写入草稿箱",
			uploadCover: "上传封面",
			coverChosen: "已选择封面",
			needCover: "请先上传封面。没有封面不会写入草稿箱。",
			draftUnavailable: "探测未通过，不能写入草稿箱。",
			draftSaved: "已写入草稿箱 {id}",
			draftFailed: "草稿没有写入。",
			draftEmpty: "标题或正文是空的，没有写入草稿箱。",
			draftStop: "写入草稿箱后停住，不发表。",
			authorLabel: "作者",
			contentSourceUrl: "原文链接",
			openComment: "开启留言",
			fansOnlyComment: "仅粉丝可留言",
			draftDefaults: "写入草稿箱",
			miniProgram: "小程序",
			miniHint: "整个 profile 一份，不跟着公众号切换。只用于数据看板。留空不会覆盖已保存的密钥。",
			mpAppId: "小程序 AppID",
			mpAppSecret: "小程序 AppSecret",
			mpSaved: "小程序密钥已保存。",
			sourceUrlInvalid: "原文链接需要以 http:// 或 https:// 开头。",
			sourceUrl: "这篇原文链接",
			sourceUrlHint: "留空则用配置里的原文链接。",
			boardLead: "近 7 天，截止到昨天。草稿箱里的稿子没有阅读数。",
			boardRefresh: "刷新",
			boardOfficial: "公众号",
			boardMini: "小程序",
			boardNewUser: "新增关注",
			boardCancelUser: "取消关注",
			boardNetUser: "净增",
			boardCumulate: "累计用户",
			boardDrafts: "本机草稿",
			boardReadCount: "阅读次数",
			boardReadUser: "阅读人数",
			boardShare: "分享",
			boardFav: "收藏",
			boardOri: "原文阅读",
			boardNoArticles: "这几天没有图文数据。",
			boardSessions: "打开次数",
			boardVisitPv: "访问次数",
			boardVisitUv: "访问人数",
			boardVisitNew: "新用户",
			boardStayUv: "人均停留（秒）",
			boardStaySession: "次均停留（秒）",
			boardDepth: "访问深度",
			boardRetainNew: "新增次日留存",
			boardRetainActive: "活跃次日留存",
			boardPages: "昨天访问最多的页面",
			boardPagePath: "路径",
			boardPagePv: "次数",
			boardPageUv: "人数",
			boardNoPages: "昨天没有页面数据。",
			boardMiniEmpty: "还没有保存小程序的 AppID 和 AppSecret。",
			boardOfficialEmpty: "还没有保存公众号的 AppID 和 AppSecret。",
			boardRange: "{begin} 至 {end}",
			boardLoading: "正在读取数据",
			boardFailed: "数据没有取到。",
			boardPermission: "这个账号没有数据接口权限。",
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
			stageOfficeExport: "导出",
			addAccount: "添加账号",
			switchAccount: "切换账号",
			accountMenu: "公众号账号",
			accountName: "名称",
			thisAccountEmpty: "这个账号还没有作品",
			addAccountFirst: "先添加一个公众号，作品会归到它名下。",
			removeAccount: "移除账号",
			removeAccountBlocked: "还有 {count} 篇作品，先删除后再移除。",
			removeAccountConfirm: "将删除本机保存的 AppSecret 和这个号的草稿默认。微信草稿箱里的稿不会被撤回。",
			duplicateAppId: "这个 AppID 已经在列表里。",
			appIdLocked: "已有作品，AppID 已锁定。",
			hasWorks: "还有作品，不能移除这个号。",
			removeAccountNow: "确认移除"
		};
		const en = {
			panel: "Matrix Studio",
			emptyWorks: "No works yet",
			emptyWorksHint: "Choose New work to start one for this channel.",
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
			catalog: "Catalog",
			expand: "Expand ",
			collapse: "Collapse ",
			backToWorks: "Works",
			workStatus: "Status",
			statusFilter: "Filter by status",
			emptyStatus: "No work in this status",
			emptyStatusHint: "Choose the status card again to show every work of the channel.",
			configLead: "Config belongs to the channel and is not stored as a work’s state.",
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
			evidence: "Evidence",
			noEvidence: "This draft has no evidence yet.",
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
			pageCreate: "Create",
			pageBoard: "Data",
			statusDrafting: "Drafting",
			statusPending: "Needs confirmation",
			statusDelivered: "Delivered",
			statusReview: "Needs review",
			install: "Install",
			login: "Sign-in",
			installed: "Installed",
			notInstalled: "Not installed",
			loggedIn: "Signed in",
			loggedOut: "Signed out",
			nickname: "Name",
			installAction: "Install",
			installNeedsRuntime: "Install did not finish. Missing {runtime}.",
			loginAction: "Scan to sign in",
			logoutAction: "Log out",
			loginAgain: "Sign in again",
			loginTimeout: "Sign-in timed out. You can start again.",
			qrAlt: "Sign-in QR code",
			failureCaptcha: "A captcha or security check appeared, so this stopped.",
			failureLoggedOut: "Sign-in expired. Go back to Config to sign in.",
			openConfig: "Open Config",
			deliver: "Deliver",
			confirmSubmit: "Confirm submit",
			deliverNeedsClean: "Accept or reject the open edits before delivering.",
			publishReady: "Filled on the publish page. Nothing has been submitted.",
			publishAccount: "Account",
			publishBody: "Body",
			reviewStopped: "Submit was clicked without a success signal. This work needs review and will not be retried.",
			appId: "AppID",
			appSecret: "AppSecret",
			accountSection: "Account",
			credentialHint: "A blank pair keeps the saved credentials. Clear, then save, to remove the AppID and AppSecret.",
			credentialPair: "Enter the AppID and the AppSecret together. Replacing only the secret does not require the AppID.",
			wxConfigLead: "The account above owns the name, credentials, and draft defaults. The mini program below is one for the whole profile.",
			wxConfigEmpty: "No official account yet.",
			wxConfigEmptyHint: "The name, AppID, AppSecret, and draft defaults belong to an account. Credentials are entered when you add the account, not again on this page.",
			accountIdentityHint: "The secret was saved when this account was added. Only the last four characters are shown. Replace it to change the secret. Remove the account to drop it.",
			draftAccountHint: "Used only when writing this account’s draft box. These are not part of adding an account.",
			replaceSecret: "Replace secret",
			replaceAppId: "Replace AppID",
			secretKeep: "Leave this blank to keep the current secret.",
			addAccountHint: "Enter the AppID and AppSecret here. Draft defaults are filled on the config page after the account exists.",
			clearCredentials: "Clear",
			undoClear: "Undo clear",
			clearCredentialsPending: "Save will remove the stored AppID and AppSecret.",
			clearMiniPending: "Save will remove the stored mini program AppID and AppSecret.",
			fansOnlyNeedsComment: "Turn on comments first",
			saveCredentials: "Save",
			saveAccount: "Save account",
			saveMini: "Save mini program",
			appIdMasked: "AppID · {mask}",
			secretMasked: "AppSecret write-only · {mask}",
			probeOk: "Drafts can be written",
			probeCredentials: "The credentials are wrong. Check the AppID and AppSecret.",
			probePermission: "This account cannot write drafts.",
			probeWhitelist: "Check the IP whitelist in the WeChat admin.",
			probePlatform: "{detail}",
			probeNetwork: "The WeChat API could not be reached.",
			probeUnconfigured: "No AppID and AppSecret have been saved.",
			writeDraft: "Write to draft box",
			uploadCover: "Upload cover",
			coverChosen: "Cover selected",
			needCover: "Upload a cover first. The draft API is not called without one.",
			draftUnavailable: "The probe did not pass, so the draft box stays closed.",
			draftSaved: "Written to the draft box {id}",
			draftFailed: "The draft was not written.",
			draftEmpty: "The title or body is empty, so nothing was written.",
			draftStop: "Writing stops at the draft box. Nothing is published.",
			authorLabel: "Author",
			contentSourceUrl: "Source link",
			openComment: "Open comments",
			fansOnlyComment: "Followers only",
			draftDefaults: "Draft box",
			miniProgram: "Mini program",
			miniHint: "One pair for the whole profile. It does not follow the official account. Used only by the data board. A blank pair keeps the saved secret.",
			mpAppId: "Mini program AppID",
			mpAppSecret: "Mini program AppSecret",
			mpSaved: "Mini program credentials are saved.",
			sourceUrlInvalid: "The source link has to start with http:// or https://.",
			sourceUrl: "Source link for this article",
			sourceUrlHint: "Leave this blank to use the link from Config.",
			boardLead: "The last 7 days, through yesterday. Drafts have no read counts.",
			boardRefresh: "Refresh",
			boardOfficial: "Official account",
			boardMini: "Mini program",
			boardNewUser: "New followers",
			boardCancelUser: "Unfollows",
			boardNetUser: "Net",
			boardCumulate: "Total followers",
			boardDrafts: "Drafts on this machine",
			boardReadCount: "Reads",
			boardReadUser: "Readers",
			boardShare: "Shares",
			boardFav: "Saves",
			boardOri: "Source reads",
			boardNoArticles: "No article figures in this range.",
			boardSessions: "Opens",
			boardVisitPv: "Visits",
			boardVisitUv: "Visitors",
			boardVisitNew: "New visitors",
			boardStayUv: "Time per visitor (s)",
			boardStaySession: "Time per open (s)",
			boardDepth: "Visit depth",
			boardRetainNew: "New-visitor return",
			boardRetainActive: "Active-visitor return",
			boardPages: "Most visited pages yesterday",
			boardPagePath: "Path",
			boardPagePv: "Visits",
			boardPageUv: "Visitors",
			boardNoPages: "No page figures for yesterday.",
			boardMiniEmpty: "No mini program AppID and AppSecret have been saved.",
			boardOfficialEmpty: "No official account AppID and AppSecret have been saved.",
			boardRange: "{begin} to {end}",
			boardLoading: "Loading figures",
			boardFailed: "The figures were not loaded.",
			boardPermission: "This account cannot read data.",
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
			stageOfficeExport: "Export",
			addAccount: "Add account",
			switchAccount: "Switch account",
			accountMenu: "Official accounts",
			accountName: "Name",
			thisAccountEmpty: "This account has no works yet",
			addAccountFirst: "Add an official account first. Works will belong to it.",
			removeAccount: "Remove account",
			removeAccountBlocked: "{count} works are still here. Delete them before removing the account.",
			removeAccountConfirm: "This deletes the saved AppSecret and this account’s draft defaults. Drafts already in WeChat stay there.",
			duplicateAppId: "This AppID is already in the list.",
			appIdLocked: "This account has works, so the AppID stays locked.",
			hasWorks: "This account still has works, so it cannot be removed.",
			removeAccountNow: "Remove it"
		};
		const NS = "matrix-studio";
		//#endregion
		//#region src/shell/remote.ts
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
					}, {
						name: "accountId",
						wire: "accountId",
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
		const PAGES = ["config", "create"];
		/** 公众号 has a data board. Other channels stay on config and create. */
		function pagesFor(channel) {
			if (channel === "wx") return [
				"config",
				"create",
				"board"
			];
			return PAGES;
		}
		/** Registry order. The shell chooses which of these entries the catalog draws. */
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
		const WORK_STATUSES = [
			"创作中",
			"待确认",
			"已交付",
			"待复核"
		];
		//#endregion
		//#region src/shell/board.tsx
		/**
		* Data board. Figures come from the WeChat adapter.
		* The page does not publish, and it does not show payment.
		*/
		function boardInput(accountId, refresh) {
			const body = {};
			if (accountId !== void 0) body.accountId = accountId;
			if (refresh) body.refresh = true;
			return Object.keys(body).length === 0 ? "" : JSON.stringify(body);
		}
		function BoardPage({ t, api, accountId, accountLabel }) {
			const [report, setReport] = (0, react.useState)(void 0);
			const [failed, setFailed] = (0, react.useState)(false);
			const [busy, setBusy] = (0, react.useState)(false);
			(0, react.useEffect)(() => {
				let cancel = false;
				setBusy(true);
				api.callAdapter("wx", "board", boardInput(accountId, false)).then((result) => {
					if (cancel) return;
					setBusy(false);
					if (result.board === void 0) {
						setFailed(true);
						return;
					}
					setFailed(false);
					setReport(result.board);
				}, () => {
					if (!cancel) {
						setBusy(false);
						setFailed(true);
					}
				});
				return () => {
					cancel = true;
				};
			}, [api, accountId]);
			async function refresh() {
				if (busy) return;
				setBusy(true);
				setFailed(false);
				try {
					const result = await api.callAdapter("wx", "board", boardInput(accountId, true));
					if (result.board === void 0) {
						setFailed(true);
						return;
					}
					setReport(result.board);
				} catch {
					setFailed(true);
				} finally {
					setBusy(false);
				}
			}
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: "matrix-studio-page",
				"data-page": "board",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "matrix-studio-page-tools",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "matrix-studio-lead",
							children: t("boardLead")
						}), report !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "matrix-studio-hint",
							"data-board-range": "",
							children: t("boardRange", {
								begin: report.begin,
								end: report.end
							})
						}) : null] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							"data-action": "refresh-board",
							disabled: busy,
							onClick: () => {
								refresh();
							},
							children: t("boardRefresh")
						})]
					}),
					busy && report === void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "matrix-studio-hint",
						children: t("boardLoading")
					}) : null,
					failed ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						role: "alert",
						className: "matrix-studio-alert",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("boardFailed") })
					}) : null,
					report !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(OfficialBoard, {
						t,
						slice: report.official,
						accountLabel
					}) : null,
					report !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(MiniBoard, {
						t,
						slice: report.mini
					}) : null
				]
			});
		}
		function OfficialBoard({ t, slice, accountLabel }) {
			const net = slice.newUser - slice.cancelUser;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "matrix-studio-section",
				"data-board": "official",
				"data-board-status": slice.status,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", {
						"data-account-label": accountLabel,
						children: accountLabel ?? t("boardOfficial")
					}),
					slice.status !== "ok" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "matrix-studio-hint",
						children: sliceReason(t, slice.reason, slice.detail, "boardOfficialEmpty")
					}) : null,
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "matrix-studio-stats",
						children: [
							slice.status === "ok" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Metric, {
								label: t("boardNewUser"),
								value: String(slice.newUser),
								metric: "new-user"
							}) : null,
							slice.status === "ok" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Metric, {
								label: t("boardCancelUser"),
								value: String(slice.cancelUser),
								metric: "cancel-user"
							}) : null,
							slice.status === "ok" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Metric, {
								label: t("boardNetUser"),
								value: String(net),
								metric: "net-user"
							}) : null,
							slice.status === "ok" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Metric, {
								label: t("boardCumulate"),
								value: String(slice.cumulateUser),
								metric: "cumulate-user"
							}) : null,
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Metric, {
								label: t("boardDrafts"),
								value: String(slice.draftCount),
								metric: "draft-count"
							})
						]
					}),
					slice.draftIds.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "matrix-studio-hint",
						"data-draft-ids": "",
						children: slice.draftIds.join(" ")
					}) : null,
					slice.status === "ok" && slice.articles.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("table", {
						className: "matrix-studio-table",
						"data-board-articles": "",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("tr", { children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("th", { children: t("boardOfficial") }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("th", { children: t("boardReadCount") }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("th", { children: t("boardReadUser") }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("th", { children: t("boardOri") }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("th", { children: t("boardShare") }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("th", { children: t("boardFav") })
						] }) }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("tbody", { children: slice.articles.map((article) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("tr", {
							"data-article-title": article.title,
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", { children: article.title }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", { children: article.readCount }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", { children: article.readUser }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", { children: article.oriReadCount }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", { children: article.shareCount }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", { children: article.favCount })
							]
						}, article.title)) })]
					}) : null,
					slice.status === "ok" && slice.articles.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "matrix-studio-hint",
						children: t("boardNoArticles")
					}) : null
				]
			});
		}
		function MiniBoard({ t, slice }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "matrix-studio-section",
				"data-board": "mini",
				"data-board-status": slice.status,
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: t("boardMini") }),
					slice.status !== "ok" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "matrix-studio-hint",
						children: sliceReason(t, slice.reason, slice.detail, "boardMiniEmpty")
					}) : null,
					slice.status === "ok" ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
						/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
							className: "matrix-studio-stats",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Metric, {
									label: t("boardSessions"),
									value: String(slice.sessionCount),
									metric: "sessions"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Metric, {
									label: t("boardVisitPv"),
									value: String(slice.visitPv),
									metric: "visit-pv"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Metric, {
									label: t("boardVisitUv"),
									value: String(slice.visitUv),
									metric: "visit-uv"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Metric, {
									label: t("boardVisitNew"),
									value: String(slice.visitUvNew),
									metric: "visit-new"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Metric, {
									label: t("boardStayUv"),
									value: slice.stayTimeUv.toFixed(1),
									metric: "stay-uv"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Metric, {
									label: t("boardStaySession"),
									value: slice.stayTimeSession.toFixed(1),
									metric: "stay-session"
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Metric, {
									label: t("boardDepth"),
									value: slice.visitDepth.toFixed(1),
									metric: "depth"
								}),
								slice.retainNew !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Metric, {
									label: t("boardRetainNew"),
									value: `${slice.retainNew}%`,
									metric: "retain-new"
								}) : null,
								slice.retainActive !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Metric, {
									label: t("boardRetainActive"),
									value: `${slice.retainActive}%`,
									metric: "retain-active"
								}) : null
							]
						}),
						/* @__PURE__ */ (0, react_jsx_runtime.jsx)("h3", { children: t("boardPages") }),
						slice.pages.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("table", {
							className: "matrix-studio-table",
							"data-board-pages": "",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("tr", { children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("th", { children: t("boardPagePath") }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("th", { children: t("boardPagePv") }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("th", { children: t("boardPageUv") })
							] }) }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("tbody", { children: slice.pages.map((page) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("tr", {
								"data-page-path": page.path,
								children: [
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", { children: page.path }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", { children: page.pv }),
									/* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", { children: page.uv })
								]
							}, page.path)) })]
						}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							className: "matrix-studio-hint",
							children: t("boardNoPages")
						})
					] }) : null
				]
			});
		}
		function Metric({ label, value, metric }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("article", {
				className: "matrix-studio-stat",
				"data-metric": metric,
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("header", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: label }) }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: value })]
			});
		}
		function sliceReason(t, reason, detail, emptyKey) {
			switch (reason) {
				case "unconfigured": return t(emptyKey);
				case "credentials": return t("probeCredentials");
				case "permission": return t("boardPermission");
				case "whitelist": return t("probeWhitelist");
				case "network": return t("probeNetwork");
				case "platform": return t("probePlatform", { detail: detail ?? "" });
				default: return t("boardFailed");
			}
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
				source: void 0,
				paragraphs: [],
				tags: void 0
			};
			for (const block of blocks) if (block.kind === "cover" && arranged.cover === void 0) arranged.cover = block;
			else if (block.kind === "title" && arranged.title === void 0) arranged.title = block;
			else if (block.kind === "paragraph") arranged.paragraphs.push(block);
			else if (channel === "wx" && block.kind === "digest" && arranged.digest === void 0) arranged.digest = block;
			else if (channel === "wx" && block.kind === "source" && arranged.source === void 0) arranged.source = block;
			else if (channel === "xhs" && block.kind === "tags" && arranged.tags === void 0) arranged.tags = block;
			return arranged;
		}
		//#endregion
		//#region src/shell/glyphs.tsx
		/** Filled domain marks. Lower layers use the same hue at a lower opacity. */
		const FILLED = {
			media: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M12 2.15 3.15 6.85 12 11.55 20.85 6.85 12 2.15Z" }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					opacity: "0.62",
					d: "M3.15 10.35 12 15.05 20.85 10.35v2.15L12 17.2 3.15 12.5Z"
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					opacity: "0.36",
					d: "M3.15 15.05 12 19.75 20.85 15.05v2.15L12 21.9 3.15 17.2Z"
				})
			] }),
			stock: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					opacity: "0.4",
					d: "M4.15 4.3h1.6V18.2h14.2v1.6H4.15Z"
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					opacity: "0.28",
					d: "M7.3 17.5 10.7 12.6 13.4 14.7 19.1 8.3v9.2H7.3Z"
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
					fill: "none",
					stroke: "currentColor",
					strokeWidth: "2.05",
					strokeLinecap: "round",
					strokeLinejoin: "round",
					d: "M7.3 17.2 10.7 12.6 13.4 14.7 19.1 8.3"
				}),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("circle", {
					cx: "19.1",
					cy: "8.3",
					r: "1.5"
				})
			] }),
			office: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
				fillRule: "evenodd",
				d: "M4.15 8.15A1.85 1.85 0 0 1 6 6.3h12a1.85 1.85 0 0 1 1.85 1.85v10.15A1.85 1.85 0 0 1 18 20.15H6a1.85 1.85 0 0 1-1.85-1.85V8.15Zm.15 4.15h15.4v1.7H4.3v-1.7Z"
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.75",
				strokeLinecap: "round",
				d: "M9.15 6.5V5.25A1.55 1.55 0 0 1 10.7 3.7h2.6a1.55 1.55 0 0 1 1.55 1.55V6.5"
			})] }),
			commerce: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M7.15 8.45h9.7l.85 10.35a1.65 1.65 0 0 1-1.64 1.78H7.94a1.65 1.65 0 0 1-1.64-1.78l.85-10.35Z" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", {
				fill: "none",
				stroke: "currentColor",
				strokeWidth: "1.75",
				strokeLinecap: "round",
				d: "M9.35 8.45V6.55a2.65 2.65 0 0 1 5.3 0v1.9"
			})] })
		};
		const PATH = {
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
			create: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M4 20h4l10.2-10.2a1.8 1.8 0 0 0-2.5-2.6L5.5 17.4 4 20z" }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m13.2 6.8 2.6 2.6" })] }),
			board: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M4 19.5h16" }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M7 16.5V10" }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M12 16.5V6" }),
				/* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M17 16.5v-4" })
			] }),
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
			}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "M5.6 19.4a6.4 6.4 0 0 1 12.8 0" })] }),
			chevron: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("path", { d: "m6.5 9.5 5.5 5.5 5.5-5.5" })
		};
		function Glyph({ name, size = 15 }) {
			const painted = FILLED[name];
			if (painted) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("svg", {
				className: "matrix-studio-glyph",
				width: size,
				height: size,
				viewBox: "0 0 24 24",
				fill: "currentColor",
				"aria-hidden": "true",
				children: painted
			});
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
		//#region src/shell/canvas.tsx
		/**
		* Creation canvas. The note is a pure rendering of the work's blocks.
		* A patch stays beside its block until the user accepts or rejects it.
		*/
		function CreationCanvas({ t, work, title, actions, completeTurn, onAccept, publish, wxDraft }) {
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
						}),
						publish !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PublishBar, {
							t,
							work,
							title,
							locked: pending.length > 0,
							publish
						}) : null,
						wxDraft !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(WxDraftBar, {
							t,
							work,
							locked: pending.length > 0,
							draft: wxDraft
						}) : null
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
		function WxDraftBar({ t, work, locked, draft }) {
			const [cover, setCover] = (0, react.useState)(void 0);
			const [askCover, setAskCover] = (0, react.useState)(false);
			const blockSource = work.blocks.find((block) => block.kind === "source")?.text ?? "";
			const [sourceWork, setSourceWork] = (0, react.useState)(work.id);
			const [sourceUrl, setSourceUrl] = (0, react.useState)(blockSource);
			if (work.id !== sourceWork) {
				setSourceWork(work.id);
				setSourceUrl(work.blocks.find((block) => block.kind === "source")?.text ?? "");
			}
			if (!draft.available) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				"data-draft": "closed",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
					className: "matrix-studio-hint",
					children: t("draftUnavailable")
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
					type: "button",
					"data-action": "open-config",
					onClick: draft.onOpenConfig,
					children: t("openConfig")
				})]
			});
			if (work.status === "已交付") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
				"data-draft": "done",
				children: t("draftSaved", { id: work.receipt?.draftId ?? "" })
			});
			async function chooseCover(event) {
				const file = event.target.files?.[0];
				if (file === void 0 || file.type !== "image/jpeg" && file.type !== "image/png") {
					setCover(void 0);
					setAskCover(true);
					return;
				}
				const bytes = new Uint8Array(await file.arrayBuffer());
				if (bytes.length === 0 || bytes.length > 2e6) {
					setCover(void 0);
					setAskCover(true);
					return;
				}
				let binary = "";
				for (const byte of bytes) binary += String.fromCharCode(byte);
				setCover({
					filename: file.name,
					mime: file.type,
					base64: btoa(binary)
				});
				setAskCover(false);
			}
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				"data-draft": "ready",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
						className: "matrix-studio-cover-picker",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("sourceUrl") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							"aria-label": t("sourceUrl"),
							"data-action": "source-url",
							value: sourceUrl,
							placeholder: draft.defaultSourceUrl ?? "",
							onChange: (event) => {
								setSourceUrl(event.target.value);
							}
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "matrix-studio-hint",
						children: t("sourceUrlHint")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
						className: "matrix-studio-cover-picker",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("uploadCover") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
							type: "file",
							accept: "image/jpeg,image/png",
							"data-action": "upload-cover",
							onChange: (event) => {
								chooseCover(event);
							}
						})]
					}),
					cover !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "matrix-studio-hint",
						"data-cover": "chosen",
						children: t("coverChosen")
					}) : null,
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "matrix-studio-primary",
						"data-action": "write-draft",
						disabled: locked,
						onClick: () => {
							if (locked) return;
							if (cover === void 0) {
								setAskCover(true);
								return;
							}
							setAskCover(false);
							draft.onWrite(cover, sourceUrl);
						},
						children: t("writeDraft")
					}),
					locked ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "matrix-studio-hint",
						children: t("deliverNeedsClean")
					}) : null,
					askCover ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "matrix-studio-hint",
						"data-draft": "needs-cover",
						children: t("needCover")
					}) : null,
					draft.notice !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						role: "alert",
						className: "matrix-studio-alert",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: draft.notice })
					}) : null
				]
			});
		}
		function bodyText(work) {
			return work.blocks.filter((block) => block.kind === "paragraph").map((block) => block.text.trim()).filter((text) => text.length > 0).join("\n\n");
		}
		function PublishBar({ t, work, title, locked, publish }) {
			if (publish.blocked !== void 0) {
				const message = publish.blocked === "captcha" ? t("failureCaptcha") : t("failureLoggedOut");
				return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					"data-publish": "blocked",
					"data-failure": publish.blocked,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						role: "alert",
						className: "matrix-studio-alert",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: message })
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						"data-action": "open-config",
						onClick: publish.onOpenConfig,
						children: t("openConfig")
					})]
				});
			}
			if (work.status === "待复核") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
				"data-publish": "review",
				children: t("reviewStopped")
			});
			if (work.status === "已交付") return null;
			if (work.status === "待确认") return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				"data-publish": "ready",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "matrix-studio-hint",
						children: t("publishReady")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "matrix-studio-preview",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", { children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("publishAccount") }),
								" ",
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
									"data-publish-account": "",
									children: publish.account ?? ""
								})
							] }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("strong", {
								"data-publish-title": "",
								children: title
							}) }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								"data-publish-body": "",
								children: bodyText(work)
							})
						]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "matrix-studio-primary",
						"data-action": "confirm-submit",
						disabled: locked,
						onClick: publish.onSubmit,
						children: t("confirmSubmit")
					}),
					locked ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "matrix-studio-hint",
						children: t("deliverNeedsClean")
					}) : null,
					publish.notice !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						role: "alert",
						className: "matrix-studio-alert",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: publish.notice })
					}) : null
				]
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				"data-publish": "fill",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "matrix-studio-primary",
						"data-action": "deliver",
						disabled: locked,
						onClick: publish.onFill,
						children: t("deliver")
					}),
					locked ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "matrix-studio-hint",
						children: t("deliverNeedsClean")
					}) : null,
					publish.notice !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						role: "alert",
						className: "matrix-studio-alert",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: publish.notice })
					}) : null
				]
			});
		}
		function Note({ t, work, arranged, selectedId, pending, onChoose, onAccept, onReject }) {
			const blocks = [
				arranged.cover,
				arranged.title,
				arranged.digest,
				arranged.source,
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
		* Put the catalog above the workspace when the panel is below the compact threshold.
		* At or above it, the catalog sits to the left of the workspace.
		* @param width - measured panel width in CSS pixels.
		*/
		function layoutForWidth(width) {
			if (!Number.isFinite(width) || width < 720) return "stack";
			return "split";
		}
		//#endregion
		//#region src/shell/styles.ts
		/**
		* Studio chrome. Colors come from the host alias tokens so light and dark
		* schemes stay intact. Wide panels put the catalog on the left and the
		* workspace on the right; narrow panels turn the catalog into a strip above.
		*/
		const studioCss = `
.matrix-studio {
  --ms-accent-soft: color-mix(in srgb, var(--dsw-alias-link) 14%, transparent);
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
.matrix-studio-shell {
  display: flex;
  flex: 1 1 auto;
  gap: 0.75rem;
  min-width: 0;
  min-height: 0;
}
.matrix-studio[data-layout="split"] .matrix-studio-shell {
  flex-direction: row;
  align-items: stretch;
}
.matrix-studio[data-layout="stack"] .matrix-studio-shell {
  flex-direction: column;
}
.matrix-studio-catalog {
  display: flex;
  flex-direction: column;
  gap: 0.55rem;
  min-width: 0;
  min-height: 0;
  padding: 0.85rem 0.6rem 0.9rem;
  border-radius: var(--dsw-radius-lg, 16px);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 5.5%, var(--dsw-alias-bg-base));
  box-shadow: inset 0 0 0 0.5px var(--dsw-alias-border-l2);
}
.matrix-studio[data-layout="split"] .matrix-studio-catalog {
  flex: 0 0 12.5rem;
  width: 12.5rem;
  overflow: auto;
  scrollbar-width: thin;
  scrollbar-color: var(--dsw-alias-scrollbar-bg-l1) transparent;
}
.matrix-studio[data-layout="stack"] .matrix-studio-catalog {
  flex: none;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.35rem 0.6rem;
  padding: 0.6rem 0.7rem;
}
.matrix-studio-brand {
  display: inline-flex;
  align-items: center;
  gap: 0.5rem;
  padding: 0 0.35rem 0.2rem;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.matrix-studio[data-layout="stack"] .matrix-studio-brand {
  padding: 0 0.35rem 0 0;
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
.matrix-studio-tree,
.matrix-studio-tree ul {
  list-style: none;
  margin: 0;
  padding: 0;
}
.matrix-studio-tree {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  min-width: 0;
}
.matrix-studio[data-layout="stack"] .matrix-studio-tree,
.matrix-studio[data-layout="stack"] .matrix-studio-tree > li {
  display: flex;
  flex-direction: row;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.15rem;
}
.matrix-studio-tree ul {
  display: flex;
  flex-direction: column;
  gap: 0.1rem;
  margin: 0.1rem 0 0.25rem;
  padding-left: 0;
}
.matrix-studio[data-layout="stack"] .matrix-studio-tree ul,
.matrix-studio[data-layout="stack"] .matrix-studio-tree ul ul {
  flex-direction: row;
  flex-wrap: wrap;
  margin: 0;
  padding-left: 0;
}
/* One row per tree node: the disclosure triangle, then the label button. */
.matrix-studio-row {
  display: flex;
  align-items: center;
  gap: 0.2rem;
  min-width: 0;
}
/* Indentation comes from the level, so every domain sits at the same left edge. */
.matrix-studio-row[data-level="2"] {
  padding-left: 0.75rem;
}
.matrix-studio-row[data-level="3"] {
  padding-left: 1.5rem;
}
/* The narrow strip is a row of names, so the level no longer indents it. */
.matrix-studio[data-layout="stack"] .matrix-studio-row {
  padding-left: 0;
}
.matrix-studio .matrix-studio-caret,
.matrix-studio-caret-space {
  display: grid;
  place-items: center;
  flex: none;
  box-sizing: border-box;
  width: 1.35rem;
  height: 1.35rem;
  padding: 0;
  border: 0;
  border-radius: 0.25rem;
  background: transparent;
  color: inherit;
}
.matrix-studio .matrix-studio-caret:hover {
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
}
.matrix-studio-caret::before {
  content: "";
  width: 0;
  height: 0;
  border-left: 0.32rem solid var(--dsw-alias-label-tertiary);
  border-top: 0.24rem solid transparent;
  border-bottom: 0.24rem solid transparent;
  transition: transform 140ms ease;
}
.matrix-studio-caret[data-open="true"]::before {
  transform: rotate(90deg);
}
/* The label takes the rest of the row, so every level starts and ends the same.
   justify-content is repeated because the shared button rule centres by default. */
.matrix-studio .matrix-studio-row > .matrix-studio-node {
  flex: 1 1 auto;
  justify-content: flex-start;
  width: auto;
  min-width: 0;
}
.matrix-studio-node {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 0.4rem;
  flex: 1 1 auto;
  width: 100%;
  min-width: 0;
  min-height: 1.85rem;
  padding: 0.3rem 0.5rem;
  border-radius: var(--dsw-radius-sm, 8px);
  color: var(--dsw-alias-label-secondary);
  text-align: start;
  white-space: nowrap;
}
.matrix-studio .matrix-studio-node {
  justify-content: flex-start;
}
.matrix-studio[data-layout="stack"] .matrix-studio-node {
  flex: none;
  width: auto;
}
.matrix-studio-node:hover {
  color: var(--dsw-alias-label-primary);
}
.matrix-studio-node[data-level="1"] {
  font-weight: 600;
  color: var(--dsw-alias-label-primary);
}
.matrix-studio-node[data-level="1"][data-enabled="false"] {
  color: var(--dsw-alias-label-secondary);
}
.matrix-studio-node[data-level="2"] {
  font-weight: 500;
}
.matrix-studio-leaf {
  color: var(--dsw-alias-label-tertiary);
}
.matrix-studio-node[data-domain-node="media"] .matrix-studio-glyph {
  color: var(--dsw-alias-state-done-primary);
}
.matrix-studio-node[data-domain-node="stock"] .matrix-studio-glyph {
  color: var(--dsw-alias-state-success-primary);
}
.matrix-studio-node[data-domain-node="office"] .matrix-studio-glyph {
  color: var(--dsw-alias-button-info-fill);
}
.matrix-studio-node[data-domain-node="commerce"] .matrix-studio-glyph {
  color: var(--dsw-alias-state-warn-primary);
}
.matrix-studio-node[data-level="2"][data-channel="xhs"] .matrix-studio-glyph {
  color: var(--dsw-alias-state-error-primary);
}
.matrix-studio-node[data-level="2"][data-channel="wx"] .matrix-studio-glyph {
  color: var(--dsw-alias-state-success-primary);
}
.matrix-studio-node[data-page-tab="config"] .matrix-studio-glyph {
  color: var(--dsw-alias-state-done-primary);
}
.matrix-studio-node[data-page-tab="create"] .matrix-studio-glyph {
  color: var(--dsw-alias-state-success-primary);
}
.matrix-studio-node[aria-current="true"] {
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-bg-layer-3);
  box-shadow:
    0 1px 2px rgba(0, 0, 0, 0.1),
    0 0 0 0.5px var(--dsw-alias-border-l2);
}
.matrix-studio-leaf[aria-current="true"] {
  color: var(--dsw-alias-label-primary);
  border-radius: 999px;
  box-shadow: 0 0 0 0.5px var(--dsw-alias-border-l2);
}
.matrix-studio-desk {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  min-width: 0;
  min-height: 0;
  overflow: auto;
  padding: 0.65rem 0.9rem 1rem;
  border-radius: var(--dsw-radius-lg, 16px);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-layer-1);
  scrollbar-width: thin;
  scrollbar-color: var(--dsw-alias-scrollbar-bg-l1) transparent;
}
.matrix-studio[data-layout="stack"] .matrix-studio-desk {
  min-height: 14rem;
}
.matrix-studio-head {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.4rem 0.65rem;
  padding-bottom: 0.7rem;
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
}
.matrix-studio-account-bar {
  display: flex;
  flex: none;
  align-items: center;
  gap: 0.4rem;
  margin-left: auto;
}
.matrix-studio-accounts {
  position: relative;
}
.matrix-studio button.matrix-studio-account-trigger {
  gap: 0.55rem;
  max-width: 100%;
  padding: 0.18rem 0.18rem 0.18rem 0.7rem;
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 7%, transparent);
  box-shadow: inset 0 0 0 1px var(--dsw-alias-border-l2);
  white-space: nowrap;
}
.matrix-studio button.matrix-studio-account-trigger:hover {
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 12%, transparent);
}
.matrix-studio button.matrix-studio-account-trigger[aria-expanded="true"] {
  box-shadow: inset 0 0 0 1px var(--dsw-alias-link);
}
.matrix-studio-account-current {
  display: inline-flex;
  align-items: baseline;
  gap: 0.35rem;
  min-width: 0;
}
.matrix-studio-account-label {
  font-weight: 600;
}
.matrix-studio-account-mask {
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
}
.matrix-studio-account-cue {
  display: inline-flex;
  align-items: center;
  gap: 0.12rem;
  padding: 0.28rem 0.5rem 0.28rem 0.62rem;
  border-radius: 999px;
  color: var(--dsw-alias-label-on-color);
  background: var(--dsw-alias-button-info-fill);
  font-size: 12px;
  font-weight: 650;
  line-height: 1;
}
.matrix-studio-account-cue .matrix-studio-glyph {
  transition: transform 140ms ease;
}
.matrix-studio-account-trigger[aria-expanded="true"] .matrix-studio-account-cue .matrix-studio-glyph {
  transform: rotate(180deg);
}
.matrix-studio button.matrix-studio-account-add {
  padding: 0.32rem 0.75rem;
  border-radius: 999px;
  white-space: nowrap;
  box-shadow: inset 0 0 0 1px var(--dsw-alias-border-l2);
}
.matrix-studio-account-menu {
  position: absolute;
  z-index: 2;
  top: calc(100% + 0.25rem);
  right: 0;
  min-width: 12rem;
  display: flex;
  flex-direction: column;
  gap: 0.15rem;
  padding: 0.35rem;
  border-radius: 0.6rem;
  background: var(--dsw-alias-bg-layer-1);
  border: 0.5px solid var(--dsw-alias-border-l1);
}
.matrix-studio-account-menu button {
  justify-content: flex-start;
  width: 100%;
}
.matrix-studio-account-menu button[aria-current="true"] {
  font-weight: 650;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
}
.matrix-studio-dialog {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  align-self: flex-start;
  gap: 0.75rem;
  width: min(100%, 28rem);
  margin: 0.9rem 0 0;
  padding: 0.95rem 1rem 1rem;
  border-radius: 14px;
  border: 1px solid var(--dsw-alias-border-l2);
}
.matrix-studio-path {
  display: flex;
  flex-wrap: wrap;
  align-items: baseline;
  margin: 0;
  font-size: 1.02rem;
  font-weight: 600;
  letter-spacing: -0.01em;
}
.matrix-studio-path > span:last-child > span:last-child {
  color: var(--dsw-alias-label-primary);
}
.matrix-studio-slash {
  color: var(--dsw-alias-label-tertiary);
  font-weight: 400;
}
.matrix-studio-current {
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
}
.matrix-studio button.matrix-studio-back {
  min-height: 1.8rem;
  padding: 0.15rem 0.6rem;
  border-radius: 999px;
  color: var(--dsw-alias-label-secondary);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);
}
.matrix-studio button.matrix-studio-head-new {
  margin-left: auto;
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
.matrix-studio-soon {
  border: 0.5px solid var(--dsw-alias-border-l2);
  border-radius: var(--dsw-radius-lg, 16px);
  background: var(--dsw-alias-bg-layer-1);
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
.matrix-studio-counts-cards {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(7.5rem, 1fr));
  gap: 0.55rem;
}
.matrix-studio button.matrix-studio-card {
  display: flex;
  align-items: center;
  justify-content: flex-start;
  gap: 0.4rem;
  min-height: 2.6rem;
  padding: 0.55rem 0.75rem;
  border-radius: var(--dsw-radius-md, 12px);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
  color: var(--dsw-alias-label-secondary);
  font-weight: 500;
}
.matrix-studio button.matrix-studio-card:hover {
  color: var(--dsw-alias-label-primary);
  background: var(--dsw-alias-interactive-bg-hover);
}
.matrix-studio button.matrix-studio-card[aria-pressed="true"] {
  color: var(--dsw-alias-label-primary);
  border-color: color-mix(in srgb, var(--ms-status, var(--dsw-alias-link)) 55%, var(--dsw-alias-border-l2));
  background: color-mix(in srgb, var(--ms-status, var(--dsw-alias-link)) 12%, var(--dsw-alias-bg-base));
}
.matrix-studio-card[data-status-card="创作中"] { --ms-status: var(--dsw-alias-state-business-primary); }
.matrix-studio-card[data-status-card="待确认"] { --ms-status: var(--dsw-alias-state-warn-primary); }
.matrix-studio-card[data-status-card="已交付"] { --ms-status: var(--dsw-alias-state-success-primary); }
.matrix-studio-card[data-status-card="待复核"] { --ms-status: var(--dsw-alias-state-done-primary); }
.matrix-studio-table {
  width: 100%;
  border-collapse: collapse;
  font-size: 13px;
}
.matrix-studio-table th {
  padding: 0.35rem 0.5rem;
  text-align: start;
  font-size: 12px;
  font-weight: 600;
  color: var(--dsw-alias-label-tertiary);
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
}
.matrix-studio-table td {
  padding: 0.4rem 0.5rem;
  text-align: start;
  vertical-align: middle;
  border-bottom: 0.5px solid var(--dsw-alias-border-l1);
}
.matrix-studio-table th:last-child,
.matrix-studio-table td:last-child {
  width: 1%;
  white-space: nowrap;
}
.matrix-studio-work-row:hover {
  background: var(--dsw-alias-interactive-bg-hover);
}
.matrix-studio-work-row[data-current="true"] {
  background: var(--ms-accent-soft);
}
.matrix-studio button.matrix-studio-work {
  justify-content: flex-start;
  width: auto;
  min-width: 0;
  padding: 0.2rem 0.25rem;
  border-radius: var(--dsw-radius-sm, 8px);
  text-align: start;
  background: transparent;
}
.matrix-studio-work-actions {
  display: inline-flex;
  flex: none;
  flex-wrap: wrap;
  justify-content: flex-end;
  gap: 0.1rem;
  margin-left: 0.35rem;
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
  display: inline-flex;
  align-items: center;
  gap: 0.45rem;
  min-width: 0;
  max-width: 100%;
  font-weight: 600;
}
.matrix-studio-work-title > button {
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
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
.matrix-studio-status[data-status="创作中"],
.matrix-studio-dot[data-status="创作中"] { --ms-status: var(--dsw-alias-state-business-primary); }
.matrix-studio-work[data-status="待确认"],
.matrix-studio-status[data-status="待确认"],
.matrix-studio-dot[data-status="待确认"] { --ms-status: var(--dsw-alias-state-warn-primary); }
.matrix-studio-work[data-status="已交付"],
.matrix-studio-status[data-status="已交付"],
.matrix-studio-dot[data-status="已交付"] { --ms-status: var(--dsw-alias-state-success-primary); }
.matrix-studio-work[data-status="待复核"],
.matrix-studio-status[data-status="待复核"],
.matrix-studio-dot[data-status="待复核"] { --ms-status: var(--dsw-alias-state-done-primary); }
.matrix-studio .matrix-studio-work:hover,
.matrix-studio .matrix-studio-work[aria-current="true"],
.matrix-studio .matrix-studio-work[aria-current="true"]:hover {
  background: transparent;
  box-shadow: none;
}
.matrix-studio .matrix-studio-work[aria-current="true"] {
  color: var(--dsw-alias-link);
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
.matrix-studio-soon-mark[data-tone="media"] {
  color: var(--dsw-alias-state-done-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-done-primary) 16%, transparent);
}
.matrix-studio-soon-mark[data-tone="stock"] {
  color: var(--dsw-alias-state-success-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 16%, transparent);
}
.matrix-studio-soon-mark[data-tone="office"] {
  color: var(--dsw-alias-button-info-fill);
  background: color-mix(in srgb, var(--dsw-alias-button-info-fill) 16%, transparent);
}
.matrix-studio-soon-mark[data-tone="commerce"] {
  color: var(--dsw-alias-state-warn-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 16%, transparent);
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
.matrix-studio-qr {
  width: 11.5rem;
  height: 11.5rem;
  object-fit: contain;
  border-radius: var(--dsw-radius-sm, 8px);
  background: #fff;
}
.matrix-studio-notes {
  display: flex;
  flex-direction: column;
  gap: 0.6rem;
}
.matrix-studio-note-card {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.55rem;
  padding: 0.85rem 0.9rem;
  border-radius: var(--dsw-radius-md, 12px);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
}
.matrix-studio-note-card p,
.matrix-studio-preview p {
  margin: 0;
}
.matrix-studio-counts {
  display: flex;
  flex-wrap: wrap;
  gap: 0.45rem 0.8rem;
  color: var(--dsw-alias-label-secondary);
  font-size: 12px;
}
.matrix-studio-preview {
  display: flex;
  flex-direction: column;
  gap: 0.35rem;
  padding: 0.75rem 0.8rem;
  border-radius: var(--dsw-radius-md, 12px);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 3%, var(--dsw-alias-bg-base));
}
.matrix-studio button:disabled {
  opacity: 0.45;
}
.matrix-studio-fields {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.7rem;
  max-width: 28rem;
}
.matrix-studio-fields label,
.matrix-studio-cover-picker {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.3rem;
  font-weight: 600;
}
.matrix-studio-fields fieldset {
  border: 0;
  margin: 0;
  padding: 0;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.7rem;
}
.matrix-studio-fields legend {
  font-weight: 650;
  padding: 0;
}
.matrix-studio-fields label.matrix-studio-check {
  flex-direction: row;
  align-items: center;
  gap: 0.45rem;
  font-weight: 500;
}
.matrix-studio-fields label.matrix-studio-check input {
  width: auto;
}
.matrix-studio-section {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.75rem;
  margin-top: 1.15rem;
}
.matrix-studio-section h3 {
  margin: 0;
  font-size: 0.95rem;
}
.matrix-studio-fields input,
.matrix-studio-cover-picker input {
  width: min(100%, 24rem);
  padding: 0.45rem 0.7rem;
  border-radius: var(--dsw-radius-sm, 8px);
  border: 0.5px solid var(--dsw-alias-border-l2);
  background: var(--dsw-alias-bg-base);
  color: inherit;
  font: inherit;
}
.matrix-studio [data-draft="ready"],
.matrix-studio [data-draft="closed"] {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.55rem;
  margin-top: 0.85rem;
}
.matrix-studio {
  --ms-line: color-mix(in srgb, var(--dsw-alias-label-primary) 14%, transparent);
  --ms-line-strong: color-mix(in srgb, var(--dsw-alias-label-primary) 26%, transparent);
  --ms-card: var(--dsw-alias-bg-layer-3, color-mix(in srgb, var(--dsw-alias-label-primary) 9%, var(--dsw-alias-bg-layer-1, var(--dsw-alias-bg-base))));
  --ms-field: color-mix(in srgb, var(--dsw-alias-label-primary) 10%, var(--dsw-alias-bg-base));
  padding: 0.7rem;
  gap: 0;
}
.matrix-studio-shell {
  gap: 0.65rem;
}
.matrix-studio-catalog {
  gap: 0.4rem;
  padding: 0.75rem 0.55rem 0.85rem;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 3.2%, var(--dsw-alias-bg-base));
  box-shadow: none;
  border: 1px solid var(--ms-line);
}
.matrix-studio[data-layout="split"] .matrix-studio-catalog {
  flex-basis: 14.5rem;
  width: 14.5rem;
}
.matrix-studio-brand {
  padding: 0.15rem 0.45rem 0.55rem;
  margin-bottom: 0.15rem;
  border-bottom: 1px solid var(--ms-line);
}
.matrix-studio[data-layout="stack"] .matrix-studio-brand {
  margin-bottom: 0;
  padding-bottom: 0;
  border-bottom: 0;
}
.matrix-studio-logo {
  width: 1.7rem;
  height: 1.7rem;
  border-radius: 0.5rem;
}
.matrix-studio[data-layout="split"] .matrix-studio-row {
  gap: 0.05rem;
}
.matrix-studio[data-layout="split"] .matrix-studio-caret,
.matrix-studio[data-layout="split"] .matrix-studio-caret-space {
  order: 2;
  width: 1.15rem;
  height: 1.15rem;
  margin-left: 0.1rem;
}
/* The disclosure mark sits on the right, so depth is only this padding.
   Each step is one icon plus the label gap, which puts a child icon under its parent's text. */
.matrix-studio[data-layout="split"] .matrix-studio-row[data-level="2"] {
  padding-left: calc(15px + 0.4rem);
}
/* A stage has no icon. One more step puts its label under a channel label, not the domain label. */
.matrix-studio[data-layout="split"] .matrix-studio-row[data-kind="stage"] {
  padding-left: calc(2 * (15px + 0.4rem));
}
.matrix-studio[data-layout="split"] .matrix-studio-row[data-level="3"] {
  padding-left: calc(2 * (15px + 0.4rem));
}
.matrix-studio[data-layout="split"] .matrix-studio-row[data-level="3"] .matrix-studio-caret-space,
.matrix-studio[data-layout="split"] .matrix-studio-row[data-kind="stage"] .matrix-studio-caret-space {
  display: none;
}
.matrix-studio-node {
  min-height: 2rem;
  padding: 0.28rem 0.5rem;
  border-radius: 0.55rem;
}
.matrix-studio-node[data-level="3"] {
  min-height: 1.75rem;
  color: var(--dsw-alias-label-secondary);
  font-weight: 500;
}
.matrix-studio-node[data-page-tab] .matrix-studio-glyph {
  color: var(--dsw-alias-label-tertiary);
}
.matrix-studio-node:hover {
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);
}
.matrix-studio-node[aria-current="true"] {
  color: var(--dsw-alias-label-primary);
  background: color-mix(in srgb, var(--dsw-alias-link) 16%, transparent);
  box-shadow: inset 2px 0 0 var(--dsw-alias-link);
}
.matrix-studio-node[data-level="2"][aria-current="true"] {
  background: transparent;
  box-shadow: none;
  font-weight: 650;
}
.matrix-studio-node[data-page-tab][aria-current="true"] .matrix-studio-glyph {
  color: var(--dsw-alias-link);
}
.matrix-studio-node.matrix-studio-leaf[aria-current="true"] {
  border-radius: 0.55rem;
  box-shadow: inset 2px 0 0 var(--dsw-alias-link);
}
.matrix-studio-node[aria-current="true"]:hover {
  background: color-mix(in srgb, var(--dsw-alias-link) 20%, transparent);
}
.matrix-studio-node[data-level="2"][aria-current="true"]:hover {
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);
}
.matrix-studio-desk {
  padding: 1.05rem 1.25rem 1.35rem;
  border: 1px solid var(--ms-line);
  background: var(--dsw-alias-bg-layer-1, var(--dsw-alias-bg-base));
}
.matrix-studio-head {
  align-items: center;
  gap: 0.75rem 1rem;
  padding-bottom: 0.8rem;
  border-bottom: 1px solid var(--ms-line);
}
.matrix-studio-heading {
  display: flex;
  flex: 1 1 auto;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.45rem;
  min-width: 0;
}
.matrix-studio-path {
  flex-direction: row;
  align-items: center;
  gap: 0;
  font-size: inherit;
  font-weight: 500;
  letter-spacing: 0;
}
.matrix-studio-crumb {
  position: relative;
  display: inline-flex;
  align-items: center;
  gap: 0.38rem;
  min-width: 0;
  margin-left: 0.8rem;
  padding-left: 0.8rem;
  color: var(--dsw-alias-label-secondary);
  font-size: 13px;
  font-weight: 500;
  line-height: 1.3;
  letter-spacing: 0;
}
.matrix-studio-crumb::before {
  content: "";
  position: absolute;
  left: 0;
  top: 50%;
  width: 1px;
  height: 0.85rem;
  transform: translateY(-50%);
  background: var(--ms-line-strong);
}
.matrix-studio-path .matrix-studio-crumb-here {
  color: var(--dsw-alias-label-primary);
  font-weight: 550;
}
.matrix-studio-slash {
  color: var(--dsw-alias-label-tertiary);
  font-size: 12px;
  font-weight: 400;
  line-height: 1;
  opacity: 1;
}
.matrix-studio-title {
  color: var(--dsw-alias-label-primary);
  font-size: 1.22rem;
  font-weight: 620;
  letter-spacing: -0.01em;
  line-height: 1.25;
  white-space: nowrap;
}
.matrix-studio-page {
  gap: 0.85rem;
  padding-top: 0.7rem;
}
.matrix-studio-config {
  max-width: 44rem;
}
.matrix-studio-lead {
  max-width: 40rem;
  font-size: 13px;
}
.matrix-studio-page-tools {
  display: flex;
  flex-wrap: wrap;
  align-items: flex-start;
  justify-content: space-between;
  gap: 0.65rem 1rem;
}
.matrix-studio-page-tools .matrix-studio-lead,
.matrix-studio-page-tools .matrix-studio-hint {
  max-width: 36rem;
}
.matrix-studio-page-tools > button {
  min-height: 2rem;
  padding: 0.3rem 0.75rem;
  border-radius: 999px;
  border: 1px solid var(--ms-line-strong);
  background: var(--ms-field);
}
.matrix-studio-banner {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.45rem;
  width: 100%;
  padding: 0.75rem 0.9rem 0.75rem 1rem;
  border-radius: 12px;
  border: 1px solid var(--ms-line-strong);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
  box-shadow: inset 3px 0 0 var(--dsw-alias-label-tertiary);
  color: var(--dsw-alias-label-primary);
}
.matrix-studio-banner[data-tone="ok"] {
  border-color: color-mix(in srgb, var(--dsw-alias-state-success-primary) 38%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 14%, transparent);
  box-shadow: inset 3px 0 0 var(--dsw-alias-state-success-primary);
}
.matrix-studio-banner[data-tone="warn"] {
  border-color: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 42%, transparent);
  background: color-mix(in srgb, var(--dsw-alias-state-warn-primary) 14%, transparent);
  box-shadow: inset 3px 0 0 var(--dsw-alias-state-warn-primary);
}
.matrix-studio-banner > p {
  margin: 0;
  font-weight: 600;
  line-height: 1.45;
}
.matrix-studio-banner > p[data-mp-probe] {
  font-weight: 500;
  color: var(--dsw-alias-label-secondary);
}
.matrix-studio-masks:empty {
  display: none;
}
.matrix-studio-masks {
  display: flex;
  flex-wrap: wrap;
  gap: 0.35rem;
}
.matrix-studio-masks p {
  margin: 0;
  padding: 0.12rem 0.5rem;
  border-radius: 999px;
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-primary);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 8%, transparent);
}
.matrix-studio .matrix-studio-fields {
  align-items: stretch;
  gap: 0.75rem;
  width: 100%;
  max-width: none;
}
.matrix-studio .matrix-studio-fields fieldset {
  width: 100%;
  margin: 0;
  padding: 0.85rem 0.95rem 1rem;
  border: 1px solid var(--ms-line);
  border-radius: 14px;
  background: var(--ms-card);
  gap: 0.7rem;
}
.matrix-studio .matrix-studio-fields legend {
  float: none;
  width: 100%;
  padding: 0;
  font-size: 14px;
  font-weight: 650;
  letter-spacing: -0.01em;
}
.matrix-studio .matrix-studio-fields .matrix-studio-hint {
  max-width: none;
}
.matrix-studio .matrix-studio-fields label:not(.matrix-studio-check) {
  width: 100%;
  gap: 0.35rem;
  font-size: 12px;
  font-weight: 600;
  color: var(--dsw-alias-label-secondary);
}
.matrix-studio-field-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 0.7rem;
  width: 100%;
}
.matrix-studio[data-layout="split"] .matrix-studio-field-grid {
  grid-template-columns: 1fr 1fr;
}
.matrix-studio .matrix-studio-fields input:not([type="checkbox"]) {
  width: 100%;
  min-height: 2.35rem;
  padding: 0.45rem 0.7rem;
  border-radius: 10px;
  border: 1px solid var(--ms-line-strong);
  background: var(--ms-field);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  box-shadow: none;
}
.matrix-studio .matrix-studio-fields input:not([type="checkbox"])::placeholder {
  color: var(--dsw-alias-label-tertiary);
  font-weight: 500;
}
.matrix-studio .matrix-studio-fields input:not([type="checkbox"]):hover {
  border-color: color-mix(in srgb, var(--dsw-alias-label-primary) 32%, transparent);
}
.matrix-studio .matrix-studio-fields input:not([type="checkbox"]):focus,
.matrix-studio .matrix-studio-fields input:not([type="checkbox"]):focus-visible {
  outline: none;
  border-color: var(--dsw-alias-link);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-link) 22%, transparent);
}
.matrix-studio-checks {
  display: flex;
  flex-direction: column;
  gap: 0.4rem;
  width: 100%;
}
.matrix-studio .matrix-studio-fields label.matrix-studio-check {
  justify-content: space-between;
  width: 100%;
  min-height: 2.6rem;
  padding: 0.5rem 0.7rem;
  border-radius: 10px;
  font-weight: 550;
  color: var(--dsw-alias-label-primary);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 4.5%, transparent);
}
.matrix-studio .matrix-studio-fields label.matrix-studio-check[data-locked="true"] {
  color: var(--dsw-alias-label-secondary);
}
.matrix-studio-check-copy {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.05rem;
  min-width: 0;
}
.matrix-studio .matrix-studio-fields label.matrix-studio-check input {
  appearance: none;
  flex: none;
  width: 2.05rem;
  height: 1.22rem;
  margin: 0;
  padding: 0;
  border: 0;
  border-radius: 999px;
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 24%, transparent);
  position: relative;
  cursor: pointer;
}
.matrix-studio .matrix-studio-fields label.matrix-studio-check input::after {
  content: "";
  position: absolute;
  top: 0.14rem;
  left: 0.14rem;
  width: 0.94rem;
  height: 0.94rem;
  border-radius: 999px;
  background: #fff;
  box-shadow: 0 1px 2px rgba(0, 0, 0, 0.28);
  transition: transform 160ms ease;
}
.matrix-studio .matrix-studio-fields label.matrix-studio-check input:checked {
  background: var(--dsw-alias-button-info-fill);
}
.matrix-studio .matrix-studio-fields label.matrix-studio-check input:checked::after {
  transform: translateX(0.82rem);
}
.matrix-studio .matrix-studio-fields label.matrix-studio-check input:disabled {
  cursor: not-allowed;
  opacity: 0.55;
}
.matrix-studio .matrix-studio-fields label.matrix-studio-check input:focus-visible {
  outline: 2px solid var(--dsw-alias-link);
  outline-offset: 2px;
  box-shadow: none;
}
.matrix-studio-field-actions {
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 0.6rem;
  width: 100%;
}
.matrix-studio .matrix-studio-field-actions button {
  min-height: 2rem;
}
.matrix-studio .matrix-studio-dialog {
  border-color: var(--ms-line);
  background: var(--ms-card);
}
.matrix-studio .matrix-studio-dialog-title {
  margin: 0;
  font-size: 14px;
  font-weight: 650;
  letter-spacing: -0.01em;
}
.matrix-studio .matrix-studio-dialog [data-probe] {
  margin: 0;
  color: var(--dsw-alias-state-warn-primary);
  font-size: 12px;
  line-height: 1.5;
}
.matrix-studio .matrix-studio-dialog label {
  display: flex;
  flex-direction: column;
  align-items: stretch;
  gap: 0.35rem;
  width: 100%;
  margin: 0;
  font-size: 12px;
  font-weight: 600;
  color: var(--dsw-alias-label-secondary);
}
.matrix-studio .matrix-studio-dialog input {
  width: 100%;
  min-height: 2.35rem;
  padding: 0.45rem 0.7rem;
  border-radius: 10px;
  border: 1px solid var(--ms-line-strong);
  background: var(--ms-field);
  color: var(--dsw-alias-label-primary);
  font: inherit;
  box-shadow: none;
}
.matrix-studio .matrix-studio-dialog input:hover {
  border-color: color-mix(in srgb, var(--dsw-alias-label-primary) 32%, transparent);
}
.matrix-studio .matrix-studio-dialog input:focus,
.matrix-studio .matrix-studio-dialog input:focus-visible {
  outline: none;
  border-color: var(--dsw-alias-link);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-link) 22%, transparent);
}
.matrix-studio .matrix-studio-dialog .matrix-studio-field-actions {
  justify-content: flex-end;
  margin-top: 0.15rem;
}
.matrix-studio .matrix-studio-dialog .matrix-studio-field-actions button:not(.matrix-studio-primary) {
  min-height: 2.2rem;
  padding: 0.4rem 0.9rem;
  color: var(--dsw-alias-label-secondary);
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 6%, transparent);
}
.matrix-studio .matrix-studio-dialog .matrix-studio-field-actions .matrix-studio-primary {
  min-height: 2.2rem;
  padding: 0.4rem 1.15rem;
}
.matrix-studio-config-empty {
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  gap: 0.45rem;
  max-width: 36rem;
}
.matrix-studio-form-bar {
  display: flex;
  justify-content: flex-end;
  width: 100%;
}
.matrix-studio .matrix-studio-form-bar .matrix-studio-primary {
  min-height: 2.2rem;
  padding: 0.4rem 1.15rem;
}
.matrix-studio textarea {
  border: 1px solid var(--ms-line-strong);
  border-radius: 10px;
  background: var(--ms-field);
}
.matrix-studio textarea:focus,
.matrix-studio textarea:focus-visible {
  outline: none;
  border-color: var(--dsw-alias-link);
  box-shadow: 0 0 0 3px color-mix(in srgb, var(--dsw-alias-link) 22%, transparent);
}
.matrix-studio-counts-cards {
  display: flex;
  flex-wrap: wrap;
  gap: 0.4rem;
}
.matrix-studio button.matrix-studio-card {
  flex: none;
  min-height: 2.15rem;
  padding: 0.28rem 0.8rem 0.28rem 0.35rem;
  border-radius: 999px;
  border: 1px solid var(--ms-line-strong);
  background: var(--ms-card);
  color: var(--dsw-alias-label-primary);
}
.matrix-studio button.matrix-studio-card[aria-pressed="true"] {
  border-color: color-mix(in srgb, var(--ms-status, var(--dsw-alias-link)) 50%, var(--ms-line));
}
.matrix-studio-board .matrix-studio-table {
  border-collapse: separate;
  border-spacing: 0 0.4rem;
}
.matrix-studio-board .matrix-studio-table th {
  border-bottom: 0;
  padding: 0 0.75rem 0.1rem;
}
.matrix-studio-board .matrix-studio-table td {
  border-bottom: 0;
  padding: 0.65rem 0.75rem;
  background: var(--ms-card);
}
.matrix-studio-board .matrix-studio-table td:first-child {
  border-radius: 12px 0 0 12px;
}
.matrix-studio-board .matrix-studio-table td:last-child {
  border-radius: 0 12px 12px 0;
}
.matrix-studio-board .matrix-studio-work-row:hover td {
  background: color-mix(in srgb, var(--dsw-alias-link) 8%, var(--ms-card));
}
.matrix-studio-page > .matrix-studio-section {
  width: 100%;
  margin-top: 0;
  padding: 0.95rem 1rem 1.05rem;
  border: 1px solid var(--ms-line);
  border-radius: 14px;
  background: var(--ms-card);
}
.matrix-studio-section h3 {
  font-size: 14px;
  font-weight: 650;
}
.matrix-studio-stat[data-metric] p {
  font-size: 1.45rem;
  font-weight: 650;
  letter-spacing: -0.03em;
  font-variant-numeric: tabular-nums;
  color: var(--dsw-alias-label-primary);
}
.matrix-studio-stat[data-metric] header {
  font-size: 12px;
  font-weight: 500;
  color: var(--dsw-alias-label-secondary);
}
.matrix-studio-stat[data-state="installed"] .matrix-studio-stat-icon,
.matrix-studio-stat[data-state="logged-in"] .matrix-studio-stat-icon {
  color: var(--dsw-alias-state-success-primary);
  background: color-mix(in srgb, var(--dsw-alias-state-success-primary) 14%, transparent);
}
.matrix-studio-table tbody tr:hover td {
  background: color-mix(in srgb, var(--dsw-alias-label-primary) 4%, transparent);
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
		//#region modules.config.ts
		/**
		* Level-1 catalog entries for this build.
		* The client reads this table when it draws the catalog. Domain registration,
		* channel adapters, and the host do not.
		* Turn an entry on, then run the existing build, to show it again.
		*/
		const moduleEntries = {
			media: true,
			stock: true,
			office: true,
			commerce: true
		};
		//#endregion
		//#region src/shell/entries.ts
		/**
		* Catalog display order. The registry keeps its own order; key order in the
		* config is not the catalog order.
		*/
		const DOMAIN_ORDER = [
			"media",
			"stock",
			"office",
			"commerce"
		];
		/** Domain ids from `order` whose entry is on. */
		function visibleDomainIds(order, entries) {
			return order.filter((id) => entries[id]);
		}
		//#endregion
		//#region src/shell/view-state.ts
		/**
		* Catalog and workspace the studio last showed.
		* The first visit opens the first level-1 entry this build still shows.
		* When that entry is 多媒体运营, the page is 公众号 / 创作. A later visit,
		* including a refresh, reads this record back. A record that cannot be read,
		* or one whose domain is hidden in this build, uses that same landing.
		*/
		const STUDIO_VIEW_KEY = "matrix-studio:view";
		const VIEW_VERSION = 1;
		const WORK_ID = /^[A-Za-z0-9][A-Za-z0-9_-]{0,80}$/;
		function defaultStudioView() {
			return {
				space: {
					domain: "media",
					channel: "wx",
					page: "create"
				},
				openDomains: ["media"],
				openChannels: ["wx"],
				lastPage: {},
				canvasOpen: false
			};
		}
		function readStudioView(entries = moduleEntries) {
			try {
				const text = studioStorage().getItem(STUDIO_VIEW_KEY);
				if (text === null || text.length === 0) return withVisibleDomain(defaultStudioView(), entries);
				return withVisibleDomain(parseStudioView(JSON.parse(text)) ?? defaultStudioView(), entries);
			} catch {
				return withVisibleDomain(defaultStudioView(), entries);
			}
		}
		/**
		* A hidden domain cannot stay on screen. The workspace moves to the first
		* entry still shown, in catalog order. When none remain, the record is left
		* as it is and the shell draws an empty catalog instead of a domain page.
		*/
		function withVisibleDomain(view, entries) {
			const visible = visibleDomainIds(DOMAIN_ORDER, entries);
			if (visible.includes(view.space.domain)) return view;
			const first = visible[0];
			if (first === void 0) return view;
			if (first === "media") return defaultStudioView();
			return closedLanding(first);
		}
		/** Later notice for a domain other than 多媒体运营. A domain with children starts open. */
		function closedLanding(domain) {
			const registered = domains.find((item) => item.id === domain);
			const hasChildren = registered !== void 0 && (registered.channels.length > 0 || registered.stages.length > 0);
			return {
				space: { domain },
				openDomains: hasChildren ? [domain] : [],
				openChannels: [],
				lastPage: {},
				canvasOpen: false
			};
		}
		function writeStudioView(view) {
			const body = {
				version: VIEW_VERSION,
				space: { ...view.space },
				openDomains: [...view.openDomains],
				openChannels: [...view.openChannels],
				lastPage: { ...view.lastPage },
				canvasOpen: view.canvasOpen,
				...view.selectedId !== void 0 ? { selectedId: view.selectedId } : {},
				...view.statusFilter !== void 0 ? { statusFilter: view.statusFilter } : {},
				...view.wxAccountId !== void 0 ? { wxAccountId: view.wxAccountId } : {}
			};
			try {
				studioStorage().setItem(STUDIO_VIEW_KEY, JSON.stringify(body));
			} catch {}
		}
		/**
		* Browser localStorage when it can be written. A runtime without one, including
		* this repo's test window, keeps the same record in memory for the page.
		*/
		function studioStorage() {
			if (resolved !== void 0) return resolved;
			resolved = nativeStorage() ?? new MemoryStorage();
			return resolved;
		}
		function nativeStorage() {
			try {
				const storage = globalThis.window?.localStorage;
				if (storage == null || typeof storage.getItem !== "function" || typeof storage.setItem !== "function") return;
				const probe = `${STUDIO_VIEW_KEY}:probe`;
				storage.setItem(probe, "1");
				storage.removeItem(probe);
				return storage;
			} catch {
				return;
			}
		}
		var MemoryStorage = class {
			items = /* @__PURE__ */ new Map();
			get length() {
				return this.items.size;
			}
			clear() {
				this.items.clear();
			}
			getItem(key) {
				return this.items.get(key) ?? null;
			}
			key(index) {
				return [...this.items.keys()][index] ?? null;
			}
			removeItem(key) {
				this.items.delete(key);
			}
			setItem(key, value) {
				this.items.set(key, value);
			}
		};
		let resolved;
		function parseStudioView(value) {
			if (!isRecord$1(value) || value.version !== VIEW_VERSION) return void 0;
			const space = parseSpace(value.space);
			if (space === void 0) return void 0;
			const openDomains = idList(value.openDomains, isDomainId) ?? [space.domain];
			const openChannels = idList(value.openChannels, isChannelId) ?? (space.channel !== void 0 ? [space.channel] : []);
			const lastPage = withCurrentPage(parseLastPage(value.lastPage), space);
			const selectedId = typeof value.selectedId === "string" && WORK_ID.test(value.selectedId) ? value.selectedId : void 0;
			const statusFilter = isWorkStatus(value.statusFilter) ? value.statusFilter : void 0;
			const wxAccountId = typeof value.wxAccountId === "string" && WORK_ID.test(value.wxAccountId) ? value.wxAccountId : void 0;
			return {
				space,
				openDomains,
				openChannels,
				lastPage,
				canvasOpen: value.canvasOpen === true && selectedId !== void 0,
				...selectedId !== void 0 ? { selectedId } : {},
				...statusFilter !== void 0 ? { statusFilter } : {},
				...wxAccountId !== void 0 ? { wxAccountId } : {}
			};
		}
		function parseSpace(value) {
			if (!isRecord$1(value) || !isDomainId(value.domain)) return void 0;
			const domain = domains.find((item) => item.id === value.domain);
			if (domain === void 0) return void 0;
			const channel = value.channel;
			const stage = value.stage;
			const page = value.page;
			if (channel !== void 0 && stage !== void 0) return void 0;
			if (isChannelId(channel)) {
				if (!domain.channels.includes(channel)) return void 0;
				if (!isPageId(page) || !pagesFor(channel).includes(page)) return void 0;
				return {
					domain: domain.id,
					channel,
					page
				};
			}
			if (channel !== void 0) return void 0;
			if (typeof stage === "string") {
				if (!domain.stages.includes(stage) || page !== void 0) return void 0;
				return {
					domain: domain.id,
					stage
				};
			}
			if (stage !== void 0 || page !== void 0) return void 0;
			return { domain: domain.id };
		}
		function parseLastPage(value) {
			if (!isRecord$1(value)) return {};
			const pages = {};
			for (const channel of ["wx", "xhs"]) {
				const page = value[channel];
				if (!isPageId(page) || !pagesFor(channel).includes(page)) continue;
				pages[channel] = page;
			}
			return pages;
		}
		/** The page on screen is the page a later click of that channel returns to. */
		function withCurrentPage(lastPage, space) {
			if (space.channel === void 0 || space.page === void 0) return lastPage;
			return {
				...lastPage,
				[space.channel]: space.page
			};
		}
		function idList(value, accept) {
			if (!Array.isArray(value)) return void 0;
			const ids = [];
			for (const item of value) {
				if (!accept(item) || ids.includes(item)) continue;
				ids.push(item);
			}
			return ids;
		}
		function isDomainId(value) {
			return typeof value === "string" && domains.some((domain) => domain.id === value);
		}
		function isChannelId(value) {
			return value === "xhs" || value === "wx";
		}
		function isPageId(value) {
			return value === "config" || value === "create" || value === "board";
		}
		function isWorkStatus(value) {
			return typeof value === "string" && WORK_STATUSES.includes(value);
		}
		function isRecord$1(value) {
			return typeof value === "object" && value !== null && !Array.isArray(value);
		}
		//#endregion
		//#region src/shell/wx-config-state.ts
		const WX_CONFIG_KEY = "matrix-studio:wx-config";
		const VERSION = 1;
		const DETAIL_MAX = 80;
		/** Empty and ready are account state. Every other reason is a probe or form error. */
		const KEPT_REASONS = /* @__PURE__ */ new Set(["ok", "unconfigured"]);
		/** Masks and draft defaults survive a refresh. Probe errors do not. */
		function durableWxConfig(outcome) {
			const reason = outcome.reason !== void 0 && KEPT_REASONS.has(outcome.reason) ? outcome.reason : void 0;
			return {
				status: outcome.status,
				...outcome.loggedIn !== void 0 ? { loggedIn: outcome.loggedIn } : {},
				...reason !== void 0 ? { reason } : {},
				...outcome.appIdMask !== void 0 ? { appIdMask: outcome.appIdMask } : {},
				...outcome.secretMask !== void 0 ? { secretMask: outcome.secretMask } : {},
				...outcome.draftAuthor !== void 0 ? { draftAuthor: outcome.draftAuthor } : {},
				...outcome.draftSourceUrl !== void 0 ? { draftSourceUrl: outcome.draftSourceUrl } : {},
				...outcome.openComment !== void 0 ? { openComment: outcome.openComment } : {},
				...outcome.fansOnlyComment !== void 0 ? { fansOnlyComment: outcome.fansOnlyComment } : {},
				...outcome.mpAppIdMask !== void 0 ? { mpAppIdMask: outcome.mpAppIdMask } : {},
				...outcome.mpSecretMask !== void 0 ? { mpSecretMask: outcome.mpSecretMask } : {}
			};
		}
		function readWxConfigView() {
			try {
				const text = studioStorage().getItem(WX_CONFIG_KEY);
				if (text === null || text.length === 0) return void 0;
				const parsed = parseWxConfigView(JSON.parse(text));
				return parsed === void 0 ? void 0 : durableWxConfig(parsed);
			} catch {
				return;
			}
		}
		/** Skip an unavailable host. A private window can refuse the write; the open page still shows the result. */
		function writeWxConfigView(outcome) {
			if (outcome.status === "unavailable") return;
			const kept = durableWxConfig(outcome);
			const body = {
				version: VERSION,
				status: kept.status,
				...kept.loggedIn !== void 0 ? { loggedIn: kept.loggedIn } : {},
				...text(kept.reason) !== void 0 ? { reason: text(kept.reason) } : {},
				...text(kept.appIdMask) !== void 0 ? { appIdMask: text(kept.appIdMask) } : {},
				...text(kept.secretMask) !== void 0 ? { secretMask: text(kept.secretMask) } : {},
				...text(kept.draftAuthor, 16) !== void 0 ? { draftAuthor: text(kept.draftAuthor, 16) } : {},
				...text(kept.draftSourceUrl, 200) !== void 0 ? { draftSourceUrl: text(kept.draftSourceUrl, 200) } : {},
				...kept.openComment !== void 0 ? { openComment: kept.openComment === true } : {},
				...kept.fansOnlyComment !== void 0 ? { fansOnlyComment: kept.fansOnlyComment === true } : {},
				...text(kept.mpAppIdMask) !== void 0 ? { mpAppIdMask: text(kept.mpAppIdMask) } : {},
				...text(kept.mpSecretMask) !== void 0 ? { mpSecretMask: text(kept.mpSecretMask) } : {}
			};
			try {
				studioStorage().setItem(WX_CONFIG_KEY, JSON.stringify(body));
			} catch {}
		}
		function parseWxConfigView(value) {
			if (!isRecord(value) || value.version !== VERSION || typeof value.status !== "string" || value.status.length === 0) return;
			const outcome = { status: value.status };
			if (typeof value.loggedIn === "boolean") outcome.loggedIn = value.loggedIn;
			assignText(outcome, "reason", value.reason);
			assignText(outcome, "detail", value.detail, DETAIL_MAX);
			assignText(outcome, "appIdMask", value.appIdMask);
			assignText(outcome, "secretMask", value.secretMask);
			assignText(outcome, "draftAuthor", value.draftAuthor, 16);
			assignText(outcome, "draftSourceUrl", value.draftSourceUrl, 200);
			if (typeof value.openComment === "boolean") outcome.openComment = value.openComment;
			if (typeof value.fansOnlyComment === "boolean") outcome.fansOnlyComment = value.fansOnlyComment;
			assignText(outcome, "mpAppIdMask", value.mpAppIdMask);
			assignText(outcome, "mpSecretMask", value.mpSecretMask);
			assignText(outcome, "mpReason", value.mpReason);
			return outcome;
		}
		function assignText(outcome, key, value, max = 200) {
			const kept = text(value, max);
			if (kept !== void 0) outcome[key] = kept;
		}
		function text(value, max = 200) {
			if (typeof value !== "string") return void 0;
			const trimmed = value.trim();
			if (trimmed.length === 0 || trimmed.length > max) return void 0;
			return trimmed;
		}
		function isRecord(value) {
			return typeof value === "object" && value !== null && !Array.isArray(value);
		}
		//#endregion
		//#region src/shell/Studio.tsx
		/**
		* Centre-column shell. It does not read a chat session: the left-sidebar row
		* opens this panel on its own. The catalog on the left is a tree of at most three
		* levels; the workspace on the right shows one page of the selected node.
		* Config is page state, not work state.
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
			create: "pageCreate",
			board: "pageBoard"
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
			create: "create",
			board: "board"
		};
		const STATUS_LABEL = {
			创作中: "statusDrafting",
			待确认: "statusPending",
			已交付: "statusDelivered",
			待复核: "statusReview"
		};
		/** Counting and filtering order for the work board. */
		const STATUS_ORDER = [
			"创作中",
			"待确认",
			"已交付",
			"待复核"
		];
		function domainInOrder(id) {
			return domains.find((item) => item.id === id);
		}
		/** The domain a channel belongs to. The catalog only shows channels under their own domain. */
		function domainOfChannel(channel) {
			return domains.find((item) => item.channels.includes(channel))?.id;
		}
		/** Expanding a node leaves its siblings alone. */
		function toggled(list, item) {
			return list.includes(item) ? list.filter((entry) => entry !== item) : [...list, item];
		}
		function withItem(list, item) {
			return list.includes(item) ? list : [...list, item];
		}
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
		function Studio({ t, api, host, width, entries }) {
			ensureStyles();
			const shown = entries ?? moduleEntries;
			const rootRef = (0, react.useRef)(null);
			const measured = useWidth(rootRef, width);
			const layout = layoutForWidth(width ?? measured);
			const rootClass = host === "main" ? "matrix-studio matrix-studio-main" : "matrix-studio";
			/**
			* Opens the first entry this build still shows. For 多媒体运营 that is
			* 公众号 / 创作, with that branch expanded. A later visit resumes the
			* catalog, page, filter, and open work when that domain is still shown.
			*/
			const [restored] = (0, react.useState)(() => readStudioView(shown));
			const [space, setSpace] = (0, react.useState)(restored.space);
			/** Expanded nodes. Domains and channels open independently; opening one leaves the others alone. */
			const [openDomains, setOpenDomains] = (0, react.useState)(restored.openDomains);
			const [openChannels, setOpenChannels] = (0, react.useState)(restored.openChannels);
			/** The page each channel was last left on. A channel not opened yet starts on 创作. */
			const [lastPage, setLastPage] = (0, react.useState)(restored.lastPage);
			/** Whether the creation canvas replaces the work table. Never written onto a work. */
			const [canvasOpen, setCanvasOpen] = (0, react.useState)(restored.canvasOpen);
			const [statusFilter, setStatusFilter] = (0, react.useState)(restored.statusFilter);
			const [works, setWorks] = (0, react.useState)([]);
			const [errors, setErrors] = (0, react.useState)([]);
			const [loading, setLoading] = (0, react.useState)(true);
			const [selectedId, setSelectedId] = (0, react.useState)(restored.selectedId);
			const [notice, setNotice] = (0, react.useState)(void 0);
			const [editingId, setEditingId] = (0, react.useState)(void 0);
			const [draftTitle, setDraftTitle] = (0, react.useState)("");
			const [confirmId, setConfirmId] = (0, react.useState)(void 0);
			const [wxAccountId, setWxAccountId] = (0, react.useState)(restored.wxAccountId);
			const [wxAccounts, setWxAccounts] = (0, react.useState)(void 0);
			const [accountMenu, setAccountMenu] = (0, react.useState)(false);
			const [addingAccount, setAddingAccount] = (0, react.useState)(false);
			const busy = (0, react.useRef)(false);
			const domainsInOrder = visibleDomainIds(DOMAIN_ORDER, shown).map(domainInOrder).filter((item) => item !== void 0);
			const domain = domainsInOrder.find((item) => item.id === space.domain);
			const channel = space.channel;
			const page = channel === void 0 ? void 0 : space.page;
			const rosterReady = wxAccounts !== void 0;
			const visible = channel === void 0 ? [] : works.filter((work) => {
				if (work.channel !== channel) return false;
				if (channel === "wx" && rosterReady && wxAccountId !== void 0) return work.accountId === wxAccountId;
				return true;
			});
			const selected = visible.find((work) => work.id === selectedId);
			const listed = statusFilter === void 0 ? visible : visible.filter((work) => work.status === statusFilter);
			const restoringCanvas = canvasOpen && page === "create" && selected === void 0 && selectedId !== void 0 && loading;
			const canvas = canvasOpen && page === "create" && selected !== void 0;
			const unboundId = canvas && selected !== void 0 && selected.sessionId === void 0 ? selected.id : void 0;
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
			(0, react.useEffect)(() => {
				writeStudioView({
					space,
					openDomains,
					openChannels,
					lastPage,
					canvasOpen,
					...selectedId !== void 0 ? { selectedId } : {},
					...statusFilter !== void 0 ? { statusFilter } : {},
					...wxAccountId !== void 0 ? { wxAccountId } : {}
				});
			}, [
				space,
				openDomains,
				openChannels,
				lastPage,
				canvasOpen,
				selectedId,
				statusFilter,
				wxAccountId
			]);
			(0, react.useEffect)(() => {
				if (channel !== "wx") return void 0;
				let cancel = false;
				const payload = wxAccountId !== void 0 ? JSON.stringify({ accountId: wxAccountId }) : "";
				api.callAdapter("wx", "loginStatus", payload).then((result) => {
					if (cancel || result.accounts === void 0) return;
					setWxAccounts(result.accounts);
					const known = result.accountId !== void 0 && result.accounts.some((item) => item.id === result.accountId) ? result.accountId : result.accounts[0]?.id;
					setWxAccountId((current) => {
						if (current !== void 0 && result.accounts?.some((item) => item.id === current)) return current;
						return known;
					});
				}, () => void 0);
				return () => {
					cancel = true;
				};
			}, [
				api,
				channel,
				wxAccountId
			]);
			(0, react.useEffect)(() => {
				if (loading || selectedId === void 0) return;
				if (works.some((work) => work.id === selectedId)) return;
				setSelectedId(void 0);
				setCanvasOpen(false);
			}, [
				loading,
				works,
				selectedId
			]);
			if (domainsInOrder.length === 0) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				ref: rootRef,
				className: rootClass,
				"data-studio": "shell",
				"data-layout": layout,
				"data-session": "none",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "matrix-studio-shell",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Catalog, {
						t,
						space,
						openDomains,
						openChannels,
						domainsInOrder,
						onDomain: () => void 0,
						onToggleDomain: () => void 0,
						onChannel: () => void 0,
						onToggleChannel: () => void 0,
						onStage: () => void 0,
						onPage: () => void 0
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", { className: "matrix-studio-desk" })]
				})
			});
			if (domain === void 0) return null;
			const activeDomain = domain;
			function applyRoster(result) {
				if (result.accounts === void 0) return;
				const accounts = result.accounts;
				setWxAccounts(accounts);
				setWxAccountId((current) => {
					if (accounts.length === 0) return void 0;
					if (result.accountId !== void 0 && accounts.some((item) => item.id === result.accountId)) return result.accountId;
					if (current !== void 0 && accounts.some((item) => item.id === current)) return current;
					return accounts[0]?.id;
				});
			}
			function chooseAccount(id) {
				setAccountMenu(false);
				setWxAccountId(id);
				const open = works.find((work) => work.id === selectedId);
				if (open !== void 0 && open.accountId !== void 0 && open.accountId !== id) setCanvasOpen(false);
			}
			async function create() {
				if (!activeDomain.enabled || channel === void 0) return;
				if (channel === "wx" && rosterReady && wxAccounts.length === 0) {
					setAddingAccount(true);
					return;
				}
				setNotice(void 0);
				try {
					const work = await api.createWork(channel, channel === "wx" ? wxAccountId : void 0);
					setWorks((current) => [...current, work]);
					setSelectedId(work.id);
					setEditingId(void 0);
					setConfirmId(void 0);
					setCanvasOpen(true);
				} catch {
					setNotice(t("createFailed"));
				}
			}
			/**
			* Move to a channel. A work stays selected only when it belongs to that channel.
			* The channel already on screen collapses instead, and the workspace stays.
			*/
			function openChannelOf(next) {
				if (next === channel && openChannels.includes(next)) {
					setOpenChannels((current) => toggled(current, next));
					return;
				}
				const nextDomain = domainOfChannel(next);
				setSpace((current) => ({
					domain: nextDomain ?? current.domain,
					channel: next,
					page: lastPage[next] ?? "create"
				}));
				setOpenChannels((current) => withItem(current, next));
				setEditingId(void 0);
				setConfirmId(void 0);
				setStatusFilter(void 0);
				if (works.find((item) => item.id === selectedId)?.channel !== next) {
					setSelectedId(void 0);
					setCanvasOpen(false);
				}
			}
			/** A node with children only expands or collapses. The workspace stays put. */
			function toggleDomain(id) {
				setOpenDomains((current) => toggled(current, id));
			}
			/** The pages of one channel expand on their own; other channels keep their state. */
			function toggleChannel(id) {
				setOpenChannels((current) => toggled(current, id));
			}
			/**
			* Level-1 row: a node with children toggles. A node without children has
			* nothing to expand, so it moves the workspace to its later notice.
			*/
			function chooseDomain(next, id) {
				if (next !== void 0 && (next.channels.length > 0 || next.stages.length > 0)) {
					toggleDomain(id);
					return;
				}
				setSpace({ domain: id });
				setEditingId(void 0);
				setConfirmId(void 0);
				setCanvasOpen(false);
			}
			function openStage(next, stage) {
				setSpace({
					domain: next,
					stage
				});
				setEditingId(void 0);
				setConfirmId(void 0);
				setCanvasOpen(false);
			}
			function openPage(nextChannel, next) {
				const nextDomain = domainOfChannel(nextChannel);
				setSpace((current) => ({
					domain: nextDomain ?? current.domain,
					channel: nextChannel,
					page: next
				}));
				setLastPage((current) => ({
					...current,
					[nextChannel]: next
				}));
				setEditingId(void 0);
				setConfirmId(void 0);
			}
			function selectWork(id) {
				if (editingId !== void 0 && editingId !== id) setEditingId(void 0);
				if (confirmId !== void 0 && confirmId !== id) setConfirmId(void 0);
				setSelectedId(id);
			}
			/** Opening a work replaces the table with its canvas; the catalog stays where it is. */
			function openCanvas(id) {
				selectWork(id);
				setCanvasOpen(true);
			}
			function closeCanvas() {
				setCanvasOpen(false);
			}
			function chooseStatus(status) {
				setStatusFilter((current) => current === status ? void 0 : status);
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
			function replaceWork(work) {
				setWorks((current) => current.map((item) => item.id === work.id ? work : item));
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
			const path = spacePath(t, space, activeDomain);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
				ref: rootRef,
				className: rootClass,
				"data-studio": "shell",
				"data-layout": layout,
				"data-domain": activeDomain.id,
				"data-space-channel": channel ?? "none",
				"data-space-page": page ?? "none",
				"data-session": "none",
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
					className: "matrix-studio-shell",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Catalog, {
						t,
						space,
						openDomains,
						openChannels,
						domainsInOrder,
						onDomain: chooseDomain,
						onToggleDomain: toggleDomain,
						onChannel: openChannelOf,
						onToggleChannel: toggleChannel,
						onStage: openStage,
						onPage: openPage
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "matrix-studio-desk",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)(WorkspaceHeader, {
								t,
								path,
								page,
								canvas: canvas || restoringCanvas,
								enabled: activeDomain.enabled && channel !== void 0,
								onBack: closeCanvas,
								onCreate: () => {
									create();
								},
								createLabel: channel === "wx" && rosterReady && wxAccounts.length === 0 ? t("addAccount") : void 0,
								accounts: channel === "wx" ? wxAccounts : void 0,
								accountId: wxAccountId,
								menuOpen: accountMenu,
								onToggleMenu: () => {
									setAccountMenu((open) => !open);
								},
								onAccount: chooseAccount,
								onAddAccount: () => {
									setAccountMenu(false);
									setAddingAccount(true);
								},
								offerAdd: channel === "wx" && rosterReady && wxAccounts.length === 0 && (page !== "create" || canvas || restoringCanvas)
							}),
							addingAccount ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(AddAccountDialog, {
								t,
								api,
								onClose: () => {
									setAddingAccount(false);
								},
								onCreated: (id) => {
									setAddingAccount(false);
									chooseAccount(id);
								}
							}) : null,
							restoringCanvas ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("section", {
								className: "matrix-studio-page",
								"data-page": "create",
								"data-restoring": "canvas",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "matrix-studio-muted",
									children: t("loading")
								})
							}) : activeDomain.enabled ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(EnabledDomain, {
								t,
								api,
								channel,
								page,
								canvas,
								listed,
								counts: statusCounts(visible),
								statusFilter,
								selected,
								selectedId,
								loading,
								errors,
								notice,
								onPage: (next) => {
									if (channel !== void 0) openPage(channel, next);
								},
								onOpen: openCanvas,
								onStatus: chooseStatus,
								onAccept: acceptBlock,
								onReplace: replaceWork,
								controls: workControls,
								account: channel === "wx" ? wxAccounts?.find((item) => item.id === wxAccountId) : void 0,
								accounts: channel === "wx" ? wxAccounts : void 0,
								onRoster: applyRoster,
								wxAccountId: channel === "wx" ? wxAccountId : void 0,
								rosterReady: channel === "wx" && rosterReady,
								onAddAccount: () => {
									setAccountMenu(false);
									setAddingAccount(true);
								},
								emptyAccount: channel === "wx" && rosterReady ? wxAccounts.length === 0 ? "roster" : "account" : void 0
							}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("section", {
								className: "matrix-studio-soon",
								"data-domain-state": "soon",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "matrix-studio-soon-hero",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "matrix-studio-soon-mark",
										"data-tone": activeDomain.id,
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
							})
						]
					})]
				})
			});
		}
		/** The header path, e.g. 多媒体运营 / 小红书 / 创作. */
		function spacePath(t, space, domain) {
			const parts = [t(DOMAIN_LABEL[domain.id])];
			if (space.channel !== void 0) parts.push(t(CHANNEL_LABEL[space.channel]));
			if (space.stage !== void 0) parts.push(t(space.stage));
			if (space.page !== void 0) parts.push(t(PAGE_LABEL[space.page]));
			return parts;
		}
		function statusCounts(works) {
			const counts = {
				创作中: 0,
				待确认: 0,
				已交付: 0,
				待复核: 0
			};
			for (const work of works) counts[work.status] += 1;
			return counts;
		}
		function Catalog({ t, space, openDomains, openChannels, domainsInOrder, onDomain, onToggleDomain, onChannel, onToggleChannel, onStage, onPage }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("nav", {
				className: "matrix-studio-catalog",
				"aria-label": t("catalog"),
				"data-catalog": "tree",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: "matrix-studio-brand",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "matrix-studio-logo",
						"aria-hidden": "true",
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(StudioIcon, { size: 15 })
					}), t("panel")]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
					className: "matrix-studio-tree",
					role: "tree",
					"aria-label": t("catalog"),
					children: domainsInOrder.map((item) => {
						const open = openDomains.includes(item.id);
						const current = space.domain === item.id && space.channel === void 0 && space.stage === void 0;
						const hasChildren = item.channels.length > 0 || item.stages.length > 0;
						return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", {
							role: "treeitem",
							"aria-expanded": hasChildren ? open : void 0,
							"data-node": item.id,
							"data-enabled": item.enabled ? "true" : "false",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "matrix-studio-row",
								"data-level": "1",
								children: [hasChildren ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Caret, {
									open,
									label: `${open ? t("collapse") : t("expand")}${t(DOMAIN_LABEL[item.id])}`,
									onToggle: () => {
										onToggleDomain(item.id);
									},
									dataToggle: item.id
								}) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "matrix-studio-caret-space",
									"aria-hidden": "true"
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
									type: "button",
									className: "matrix-studio-node",
									"data-level": "1",
									"data-domain-node": item.id,
									"data-enabled": item.enabled ? "true" : "false",
									"aria-current": current ? "true" : void 0,
									onClick: () => {
										onDomain(item, item.id);
									},
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Glyph, { name: DOMAIN_GLYPH[item.id] }), t(DOMAIN_LABEL[item.id])]
								})]
							}), open ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
								role: "group",
								children: item.enabled ? item.channels.map((id) => {
									const channelOpen = openChannels.includes(id);
									const active = space.channel === id && space.page !== void 0;
									return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("li", {
										role: "treeitem",
										"aria-expanded": channelOpen,
										"data-node": id,
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											className: "matrix-studio-row",
											"data-level": "2",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Caret, {
												open: channelOpen,
												label: `${channelOpen ? t("collapse") : t("expand")}${t(CHANNEL_LABEL[id])}`,
												onToggle: () => {
													onToggleChannel(id);
												},
												dataToggle: id
											}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
												type: "button",
												className: "matrix-studio-node",
												"data-level": "2",
												"data-channel": id,
												"aria-current": active ? "true" : void 0,
												onClick: () => {
													onChannel(id);
												},
												children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Glyph, { name: CHANNEL_GLYPH[id] }), t(CHANNEL_LABEL[id])]
											})]
										}), channelOpen ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("ul", {
											role: "group",
											children: pagesFor(id).map((next) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("li", {
												role: "treeitem",
												"data-node": next,
												children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
													className: "matrix-studio-row",
													"data-level": "3",
													children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
														className: "matrix-studio-caret-space",
														"aria-hidden": "true"
													}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
														type: "button",
														className: "matrix-studio-node matrix-studio-leaf",
														"data-level": "3",
														"data-page-tab": next,
														"aria-current": space.channel === id && space.page === next ? "true" : void 0,
														onClick: () => {
															onPage(id, next);
														},
														children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Glyph, { name: PAGE_GLYPH[next] }), t(PAGE_LABEL[next])]
													})]
												})
											}, next))
										}) : null]
									}, id);
								}) : item.stages.map((stage) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)("li", {
									role: "treeitem",
									"data-node": stage,
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
										className: "matrix-studio-row",
										"data-level": "2",
										"data-kind": "stage",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
											className: "matrix-studio-caret-space",
											"aria-hidden": "true"
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											className: "matrix-studio-node matrix-studio-leaf",
											"data-level": "2",
											"data-stage": stage,
											"data-enabled": "false",
											"aria-current": space.domain === item.id && space.stage === stage ? "true" : void 0,
											onClick: () => {
												onStage(item.id, stage);
											},
											children: t(stage)
										})]
									})
								}, stage))
							}) : null]
						}, item.id);
					})
				})]
			});
		}
		/** The disclosure triangle. It toggles its own node only and never moves the workspace. */
		function Caret({ open, label, onToggle, dataToggle }) {
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
				type: "button",
				className: "matrix-studio-caret",
				"data-open": open ? "true" : "false",
				"data-toggle": dataToggle,
				"aria-expanded": open,
				"aria-label": label,
				onClick: onToggle
			});
		}
		function WorkspaceHeader({ t, path, page, canvas, enabled, onBack, onCreate, createLabel, accounts, accountId, menuOpen, onToggleMenu, onAccount, onAddAccount, offerAdd }) {
			const title = path[path.length - 1] ?? "";
			const crumbs = path.slice(0, -1);
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", {
				className: "matrix-studio-head",
				"data-head": "workspace",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "matrix-studio-heading",
						children: [canvas ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "matrix-studio-back",
							"data-action": "back-to-works",
							onClick: onBack,
							children: ["← ", t("backToWorks")]
						}) : null, /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
							className: "matrix-studio-path",
							"data-path": path.join(" / "),
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "matrix-studio-title",
								children: title
							}), crumbs.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "matrix-studio-crumb",
								children: crumbs.flatMap((part, index) => {
									const item = /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: index === crumbs.length - 1 ? "matrix-studio-crumb-here" : void 0,
										children: part
									}, `${part}-${index}`);
									if (index === 0) return [item];
									return [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
										className: "matrix-studio-slash",
										"aria-hidden": "true",
										children: "›"
									}, `sep-${part}-${index}`), item];
								})
							}) : null]
						})]
					}),
					accounts !== void 0 && accounts.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "matrix-studio-account-bar",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(AccountSwitcher, {
							t,
							accounts,
							accountId,
							open: menuOpen,
							onToggle: onToggleMenu,
							onAccount
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "matrix-studio-account-add",
							"data-action": "add-account",
							onClick: onAddAccount,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Glyph, {
								name: "plus",
								size: 13
							}), t("addAccount")]
						})]
					}) : null,
					offerAdd ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "matrix-studio-primary",
						"data-action": "add-account",
						onClick: onAddAccount,
						children: t("addAccount")
					}) : null,
					enabled && page === "create" && !canvas ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						className: "matrix-studio-primary matrix-studio-head-new",
						"data-action": "new-work",
						onClick: onCreate,
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Glyph, { name: "plus" }), createLabel ?? t("newWork")]
					}) : null
				]
			});
		}
		function AccountSwitcher({ t, accounts, accountId, open, onToggle, onAccount }) {
			const current = accounts.find((item) => item.id === accountId) ?? accounts[0];
			const currentName = [current?.label, current?.appIdMask].filter(Boolean).join(" ");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
				className: "matrix-studio-accounts",
				"data-account-switch": "",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
					type: "button",
					className: "matrix-studio-account-trigger",
					"aria-expanded": open,
					"aria-haspopup": "menu",
					"aria-label": currentName.length > 0 ? `${t("switchAccount")}: ${currentName}` : t("switchAccount"),
					"data-action": "account-menu",
					onClick: onToggle,
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: "matrix-studio-account-current",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "matrix-studio-account-label",
							children: current?.label
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "matrix-studio-account-mask",
							children: current?.appIdMask
						})]
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
						className: "matrix-studio-account-cue",
						children: [t("switchAccount"), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Glyph, {
							name: "chevron",
							size: 12
						})]
					})]
				}), open ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
					className: "matrix-studio-account-menu",
					role: "menu",
					children: accounts.map((item) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
						type: "button",
						role: "menuitem",
						"data-account-id": item.id,
						"aria-current": item.id === current?.id ? "true" : void 0,
						onClick: () => {
							onAccount(item.id);
						},
						children: [
							item.label,
							" ",
							item.appIdMask
						]
					}, item.id))
				}) : null]
			});
		}
		function AddAccountDialog({ t, api, onClose, onCreated }) {
			const [label, setLabel] = (0, react.useState)("");
			const [appId, setAppId] = (0, react.useState)("");
			const [appSecret, setAppSecret] = (0, react.useState)("");
			const [reason, setReason] = (0, react.useState)(void 0);
			const [busy, setBusy] = (0, react.useState)(false);
			async function submit(event) {
				event.preventDefault();
				if (busy) return;
				setBusy(true);
				try {
					const result = await api.callAdapter("wx", "startLogin", JSON.stringify({
						op: "create",
						label,
						appId,
						appSecret
					}));
					if (result.reason === "duplicate" || result.reason === "unconfigured" || result.accountId === void 0) {
						setReason(result.reason ?? "unconfigured");
						return;
					}
					onCreated(result.accountId);
				} finally {
					setBusy(false);
				}
			}
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("form", {
				className: "matrix-studio-dialog",
				"data-dialog": "add-account",
				onSubmit: (event) => {
					submit(event);
				},
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "matrix-studio-dialog-title",
						children: t("addAccount")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "matrix-studio-hint",
						children: t("addAccountHint")
					}),
					reason === "duplicate" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						"data-probe": "duplicate",
						children: t("duplicateAppId")
					}) : null,
					reason !== void 0 && reason !== "duplicate" ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						"data-probe": reason,
						children: probeCopy(t, {
							status: "denied",
							reason
						})
					}) : null,
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("accountName") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						"aria-label": t("accountName"),
						autoComplete: "off",
						value: label,
						onChange: (event) => {
							setLabel(event.target.value);
						}
					})] }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("appId") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						"aria-label": t("appId"),
						autoComplete: "off",
						spellCheck: false,
						value: appId,
						onChange: (event) => {
							setAppId(event.target.value);
						}
					})] }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("appSecret") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
						"aria-label": t("appSecret"),
						type: "password",
						autoComplete: "off",
						value: appSecret,
						onChange: (event) => {
							setAppSecret(event.target.value);
						}
					})] }),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "matrix-studio-field-actions",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "button",
							onClick: onClose,
							children: t("cancelEdit")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
							type: "submit",
							className: "matrix-studio-primary",
							disabled: busy,
							children: t("addAccount")
						})]
					})
				]
			});
		}
		/**
		* The workspace. Creation shows the channel work board until a work is opened,
		* then its canvas. Config uses the whole column and shows no board.
		*/
		function EnabledDomain(props) {
			const { t, channel, page, canvas, selected, loading, errors, notice } = props;
			if (channel === void 0 || page === void 0) return null;
			if (page === "create" && !canvas) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(WorkBoard, {
				t,
				works: props.listed,
				counts: props.counts,
				statusFilter: props.statusFilter,
				selectedId: props.selectedId,
				loading,
				errors,
				notice,
				onOpen: props.onOpen,
				onStatus: props.onStatus,
				controls: props.controls,
				emptyAccount: props.emptyAccount
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(PageBody, {
				t,
				api: props.api,
				channel,
				page,
				selected,
				controls: props.controls,
				onAccept: props.onAccept,
				onPage: props.onPage,
				onReplace: props.onReplace,
				wxAccount: props.account,
				accounts: props.accounts,
				onRoster: props.onRoster,
				wxAccountId: props.wxAccountId,
				rosterReady: props.rosterReady,
				onAddAccount: props.onAddAccount
			});
		}
		function WorkBoard({ t, works, counts, statusFilter, selectedId, loading, errors, notice, onOpen, onStatus, controls, emptyAccount }) {
			const emptyTitle = statusFilter !== void 0 ? t("emptyStatus") : emptyAccount === "roster" ? t("addAccountFirst") : emptyAccount === "account" ? t("thisAccountEmpty") : t("emptyWorks");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: "matrix-studio-page matrix-studio-board",
				"data-page": "create",
				"data-board": "works",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "matrix-studio-counts-cards",
						role: "group",
						"aria-label": t("statusFilter"),
						children: STATUS_ORDER.map((status) => /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("button", {
							type: "button",
							className: "matrix-studio-card",
							"data-status-card": status,
							"aria-pressed": statusFilter === status,
							onClick: () => {
								onStatus(status);
							},
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "matrix-studio-count",
									children: counts[status]
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "matrix-studio-dot",
									"aria-hidden": "true",
									"data-status": status
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t(STATUS_LABEL[status]) })
							]
						}, status))
					}),
					notice !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Alert, { children: notice }) : null,
					errors.map((error) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Alert, { children: t("corruptWork", { id: error.id }) }, error.id)),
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
					!loading && works.length === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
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
								children: emptyTitle
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "matrix-studio-hint",
								children: statusFilter === void 0 ? t("emptyWorksHint") : t("emptyStatusHint")
							})
						]
					}) : null,
					works.length > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("table", {
						className: "matrix-studio-table",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("thead", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("tr", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("th", {
							scope: "col",
							children: t("workTitle")
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("th", {
							scope: "col",
							children: t("workStatus")
						})] }) }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("tbody", { children: works.map((work) => /* @__PURE__ */ (0, react_jsx_runtime.jsx)(WorkRow, {
							t,
							work,
							selected: work.id === selectedId,
							controls,
							onOpen: () => {
								onOpen(work.id);
							}
						}, work.id)) })]
					}) : null
				]
			});
		}
		function PageBody({ t, api, channel, page, selected, controls, onAccept, onPage, onReplace, wxAccount, accounts, onRoster, wxAccountId, rosterReady, onAddAccount }) {
			const [account, setAccount] = (0, react.useState)(void 0);
			const [publishNotice, setPublishNotice] = (0, react.useState)(void 0);
			const [publishFailure, setPublishFailure] = (0, react.useState)(void 0);
			(0, react.useEffect)(() => {
				if (page !== "create") return void 0;
				let cancel = false;
				setAccount(void 0);
				const payload = wxAccount !== void 0 ? JSON.stringify({ accountId: wxAccount.id }) : "";
				api.callAdapter(channel, "loginStatus", payload).then((result) => {
					if (!cancel) setAccount(result);
				});
				return () => {
					cancel = true;
				};
			}, [
				api,
				channel,
				page,
				wxAccount
			]);
			function rememberLogin(result) {
				setAccount(result);
				onRoster(result);
				if (result.loggedIn === true) setPublishFailure(void 0);
			}
			if (page === "config") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(ConfigPage, {
				t,
				api,
				channel,
				onLogin: rememberLogin,
				activeAccountId: channel === "wx" ? wxAccountId : wxAccount?.id,
				activeLabel: wxAccount?.label,
				workCount: wxAccount?.workCount,
				rosterReady,
				onAddAccount
			});
			if (page === "board") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(BoardPage, {
				t,
				api,
				accountId: wxAccount?.id,
				accountLabel: wxAccount?.label
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(CreatePage, {
				t,
				api,
				channel,
				selected,
				controls,
				login: account,
				publishNotice,
				publishFailure,
				onAccept,
				accountLabel: accounts?.find((item) => item.id === selected?.accountId)?.label,
				onOpenConfig: () => {
					onPage("config");
				},
				onDeliver: async (phase) => {
					if (selected === void 0 || channel !== "xhs") return;
					setPublishNotice(void 0);
					const outcome = await api.callAdapter("xhs", "deliver", JSON.stringify({
						workId: selected.id,
						phase
					}));
					if (outcome.work !== void 0) onReplace(outcome.work);
					if (outcome.nickname !== void 0) setAccount((current) => ({
						...current,
						status: "logged-in",
						loggedIn: true,
						nickname: outcome.nickname
					}));
					if (outcome.failure === "captcha" || outcome.failure === "logged-out" || outcome.failure === "not-installed") {
						setPublishFailure(outcome.failure);
						return;
					}
					setPublishFailure(void 0);
					if (outcome.publish === "submitted_unconfirmed") setPublishNotice(t("reviewStopped"));
				},
				onWriteDraft: async (cover, sourceUrl) => {
					if (selected === void 0 || channel !== "wx") return;
					setPublishNotice(void 0);
					const outcome = await api.callAdapter("wx", "deliver", JSON.stringify({
						workId: selected.id,
						cover,
						...sourceUrl.trim().length > 0 ? { contentSourceUrl: sourceUrl.trim() } : {}
					}));
					if (outcome.work !== void 0) onReplace(outcome.work);
					if (outcome.work?.status === "已交付") return;
					setPublishNotice(probeCopy(t, outcome));
				}
			});
		}
		function WorkRow({ t, work, selected, controls, onOpen }) {
			const editing = controls.editingId === work.id;
			const title = work.title.length > 0 ? work.title : t("untitled");
			if (editing) return /* @__PURE__ */ (0, react_jsx_runtime.jsx)("tr", {
				className: "matrix-studio-rename-row",
				"data-editing": work.id,
				children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", {
					colSpan: 2,
					children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("form", {
						className: "matrix-studio-rename",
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
					})
				})
			});
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("tr", {
				className: "matrix-studio-work-row",
				"data-current": selected ? "true" : "false",
				children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("td", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
					className: "matrix-studio-work-title",
					children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
						className: "matrix-studio-dot",
						"aria-hidden": "true",
						"data-status": work.status
					}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
						type: "button",
						className: "matrix-studio-work",
						"data-work-id": work.id,
						"data-status": work.status,
						"aria-current": selected ? "true" : void 0,
						onClick: onOpen,
						children: title
					})]
				}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)(WorkActions, {
					t,
					work,
					controls
				})] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("td", { children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
					className: "matrix-studio-status",
					"data-status": work.status,
					children: t(STATUS_LABEL[work.status])
				}) })]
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
		function ConfigPage({ t, api, channel, onLogin, activeAccountId, activeLabel, workCount, rosterReady, onAddAccount }) {
			const [install, setInstall] = (0, react.useState)(void 0);
			const [login, setLogin] = (0, react.useState)(void 0);
			const [qr, setQr] = (0, react.useState)(void 0);
			const [timedOut, setTimedOut] = (0, react.useState)(false);
			const [notice, setNotice] = (0, react.useState)(void 0);
			const [busy, setBusy] = (0, react.useState)(false);
			const [waiting, setWaiting] = (0, react.useState)(false);
			const poll = (0, react.useRef)(void 0);
			const loginOpen = (0, react.useRef)(false);
			const onLoginRef = (0, react.useRef)(onLogin);
			onLoginRef.current = onLogin;
			function stopPoll() {
				if (poll.current !== void 0) clearInterval(poll.current);
				poll.current = void 0;
			}
			(0, react.useEffect)(() => () => {
				stopPoll();
				if (!loginOpen.current) return;
				loginOpen.current = false;
				api.callAdapter(channel, "startLogin", "cancel");
			}, [api, channel]);
			(0, react.useEffect)(() => {
				if (channel === "wx") return void 0;
				let cancel = false;
				setQr(void 0);
				setTimedOut(false);
				setNotice(void 0);
				setWaiting(false);
				stopPoll();
				api.callAdapter(channel, "installStatus").then((result) => {
					if (!cancel) setInstall(result);
				});
				api.callAdapter(channel, "loginStatus").then((result) => {
					if (cancel) return;
					setLogin(result);
					onLoginRef.current(result);
				});
				return () => {
					cancel = true;
				};
			}, [api, channel]);
			if (channel === "wx") return /* @__PURE__ */ (0, react_jsx_runtime.jsx)(WxConfigPage, {
				t,
				api,
				onLogin,
				activeAccountId,
				activeLabel,
				workCount,
				rosterReady: rosterReady === true,
				onAddAccount: onAddAccount ?? (() => void 0)
			});
			if (!(channel === "xhs" && install !== void 0 && login !== void 0 && install.status !== "unavailable" && login.status !== "unavailable")) return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: "matrix-studio-page matrix-studio-config",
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
			const installed = install?.installed === true;
			const loggedIn = login?.loggedIn === true;
			async function installCli() {
				if (busy) return;
				setBusy(true);
				setNotice(void 0);
				try {
					const result = await api.callAdapter(channel, "install");
					setInstall(result);
					if (result.failure === "not-installed") setNotice(t("installNeedsRuntime", { runtime: result.runtime ?? "xiaohongshu-skill" }));
				} finally {
					setBusy(false);
				}
			}
			async function beginLogin() {
				if (busy) return;
				setBusy(true);
				setTimedOut(false);
				setNotice(void 0);
				stopPoll();
				try {
					const started = await api.callAdapter(channel, "startLogin");
					if (started.qrImage !== void 0) {
						setQr(started.qrImage);
						loginOpen.current = true;
					}
					if (started.loggedIn === true) {
						loginOpen.current = false;
						setLogin(started);
						onLogin(started);
						setQr(void 0);
						return;
					}
					if (started.status === "timeout" || started.failure !== void 0) {
						setTimedOut(started.status === "timeout");
						if (started.failure === "not-installed") setNotice(t("installNeedsRuntime", { runtime: started.runtime ?? "xiaohongshu-skill" }));
						if (started.failure === "captcha") setNotice(t("failureCaptcha"));
						return;
					}
					const startedAt = Date.now();
					setWaiting(true);
					poll.current = setInterval(() => {
						(async () => {
							if (Date.now() - startedAt >= 12e4) {
								stopPoll();
								setWaiting(false);
								loginOpen.current = false;
								setQr(void 0);
								setTimedOut(true);
								await api.callAdapter(channel, "startLogin", "cancel");
								return;
							}
							const next = await api.callAdapter(channel, "loginStatus");
							if (next.loggedIn === true) {
								stopPoll();
								setWaiting(false);
								loginOpen.current = false;
								setQr(void 0);
								setTimedOut(false);
								setLogin(next);
								onLogin(next);
							} else if (next.failure === "captcha") {
								stopPoll();
								setWaiting(false);
								loginOpen.current = false;
								setQr(void 0);
								setNotice(t("failureCaptcha"));
								setLogin(next);
								onLogin(next);
							}
						})();
					}, 2e3);
				} finally {
					setBusy(false);
				}
			}
			async function logout() {
				stopPoll();
				setWaiting(false);
				loginOpen.current = false;
				setQr(void 0);
				const result = await api.callAdapter(channel, "logout");
				setLogin(result);
				onLogin(result);
			}
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: "matrix-studio-page matrix-studio-config",
				"data-page": "config",
				"data-installed": installed ? "true" : "false",
				"data-logged-in": loggedIn ? "true" : "false",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "matrix-studio-lead",
						children: t("configLead")
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "matrix-studio-stats",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("article", {
							className: "matrix-studio-stat",
							"data-state": installed ? "installed" : "missing",
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
								className: "matrix-studio-stat-icon",
								"aria-hidden": "true",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Glyph, { name: "plug" })
							}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("install") })] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: installed ? t("installed") : t("notInstalled") })]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("article", {
							className: "matrix-studio-stat",
							"data-state": loggedIn ? "logged-in" : "logged-out",
							children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("header", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
									className: "matrix-studio-stat-icon",
									"aria-hidden": "true",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Glyph, { name: "user" })
								}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("login") })] }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: loggedIn ? t("loggedIn") : t("loggedOut") }),
								loggedIn && login?.nickname !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
									"data-nickname": login.nickname,
									children: [
										t("nickname"),
										" ",
										login.nickname
									]
								}) : null
							]
						})]
					}),
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "matrix-studio-actions",
						children: [
							installed ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "matrix-studio-primary",
								"data-action": "install",
								disabled: busy,
								onClick: () => {
									installCli();
								},
								children: t("installAction")
							}),
							installed && !loggedIn ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "matrix-studio-primary",
								"data-action": "login",
								disabled: busy || waiting,
								onClick: () => {
									beginLogin();
								},
								children: timedOut ? t("loginAgain") : t("loginAction")
							}) : null,
							loggedIn ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								"data-action": "logout",
								onClick: () => {
									logout();
								},
								children: t("logoutAction")
							}) : null
						]
					}),
					qr !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("img", {
						className: "matrix-studio-qr",
						"data-qr": "shown",
						alt: t("qrAlt"),
						src: qr
					}) : null,
					timedOut ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "matrix-studio-hint",
						"data-login": "timeout",
						children: t("loginTimeout")
					}) : null,
					notice !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)(Alert, { children: notice }) : null
				]
			});
		}
		function WxConfigPage({ t, api, onLogin, activeAccountId, activeLabel, workCount, rosterReady, onAddAccount }) {
			/**
			* Paint the last saved account immediately. loginStatus then refreshes it
			* from the profile, including after a refresh or a return to this page.
			*/
			const [appId, setAppId] = (0, react.useState)("");
			const [appSecret, setAppSecret] = (0, react.useState)("");
			const [label, setLabel] = (0, react.useState)(activeLabel ?? "");
			const [confirmRemove, setConfirmRemove] = (0, react.useState)(false);
			const [author, setAuthor] = (0, react.useState)(() => readWxConfigView()?.draftAuthor ?? "");
			const [sourceUrl, setSourceUrl] = (0, react.useState)(() => readWxConfigView()?.draftSourceUrl ?? "");
			const [openComment, setOpenComment] = (0, react.useState)(() => readWxConfigView()?.openComment === true);
			const [fansOnly, setFansOnly] = (0, react.useState)(() => readWxConfigView()?.fansOnlyComment === true);
			const [mpAppId, setMpAppId] = (0, react.useState)("");
			const [mpAppSecret, setMpAppSecret] = (0, react.useState)("");
			const [replacingAppId, setReplacingAppId] = (0, react.useState)(false);
			const [replacingSecret, setReplacingSecret] = (0, react.useState)(false);
			const [clearMini, setClearMini] = (0, react.useState)(false);
			const [saved, setSaved] = (0, react.useState)(() => readWxConfigView());
			const [busy, setBusy] = (0, react.useState)(false);
			const onLoginRef = (0, react.useRef)(onLogin);
			const loadTicket = (0, react.useRef)(0);
			onLoginRef.current = onLogin;
			function applySettings(result) {
				if (result.draftAuthor !== void 0) setAuthor(result.draftAuthor);
				if (result.draftSourceUrl !== void 0) setSourceUrl(result.draftSourceUrl);
				if (result.openComment !== void 0) setOpenComment(result.openComment);
				if (result.fansOnlyComment !== void 0) setFansOnly(result.fansOnlyComment);
			}
			function accept(result) {
				if (result.status === "unavailable" && readWxConfigView() !== void 0) return;
				setSaved(result);
				applySettings(result);
				writeWxConfigView(result);
				onLoginRef.current(result);
			}
			(0, react.useEffect)(() => {
				const cached = readWxConfigView();
				if (cached !== void 0) writeWxConfigView(cached);
				const mine = ++loadTicket.current;
				let cancel = false;
				const payload = activeAccountId !== void 0 ? JSON.stringify({ accountId: activeAccountId }) : "";
				api.callAdapter("wx", "loginStatus", payload).then((result) => {
					if (cancel || mine !== loadTicket.current) return;
					accept(result);
				}, () => void 0);
				return () => {
					cancel = true;
				};
			}, [api, activeAccountId]);
			(0, react.useEffect)(() => {
				setLabel(activeLabel ?? "");
			}, [activeLabel]);
			(0, react.useEffect)(() => {
				setReplacingAppId(false);
				setReplacingSecret(false);
				setAppId("");
				setAppSecret("");
				setConfirmRemove(false);
				setSaved((current) => current?.reason === void 0 ? current : {
					...current,
					reason: void 0
				});
			}, [activeAccountId]);
			function reject(reason) {
				setSaved((current) => ({
					...current ?? { status: "denied" },
					status: "denied",
					loggedIn: current?.loggedIn,
					reason
				}));
			}
			function draftSettings() {
				const settings = {};
				const nextAuthor = author.trim().slice(0, 16);
				const nextUrl = sourceUrl.trim();
				const nextOpen = openComment;
				const nextFans = openComment && fansOnly;
				if (nextAuthor !== (saved?.draftAuthor ?? "")) settings.author = nextAuthor;
				if (nextUrl !== (saved?.draftSourceUrl ?? "")) settings.contentSourceUrl = nextUrl;
				if (nextOpen !== (saved?.openComment === true)) settings.openComment = nextOpen;
				if (nextFans !== (saved?.fansOnlyComment === true)) settings.fansOnlyComment = nextFans;
				return settings;
			}
			function sourceUrlRejected() {
				if (sourceUrl.trim().length > 0 && !/^https?:\/\//i.test(sourceUrl.trim())) {
					reject("source-url");
					return true;
				}
				return false;
			}
			async function send(payload, clear) {
				setBusy(true);
				const mine = ++loadTicket.current;
				try {
					const result = Object.keys(payload).length === 0 ? await api.callAdapter("wx", "loginStatus", activeAccountId !== void 0 ? JSON.stringify({ accountId: activeAccountId }) : "") : await api.callAdapter("wx", "startLogin", JSON.stringify(payload));
					if (mine !== loadTicket.current) return;
					accept(result);
					if (clear.account) {
						setAppId("");
						setAppSecret("");
						setReplacingAppId(false);
						setReplacingSecret(false);
					}
					if (clear.mini) {
						setMpAppId("");
						setMpAppSecret("");
						setClearMini(false);
					}
					setConfirmRemove(false);
				} finally {
					setBusy(false);
				}
			}
			async function saveAccount(event) {
				event.preventDefault();
				if (busy || activeAccountId === void 0 || sourceUrlRejected()) return;
				const nextAppId = replacingAppId ? appId.trim() : "";
				const nextSecret = replacingSecret ? appSecret.trim() : "";
				if (nextAppId.length > 0 && nextSecret.length === 0) {
					reject("pair");
					return;
				}
				const payload = {
					op: "update",
					accountId: activeAccountId
				};
				const settings = draftSettings();
				if (Object.keys(settings).length > 0) payload.settings = settings;
				const nextLabel = label.trim();
				if (nextLabel.length > 0 && nextLabel !== (activeLabel ?? "")) payload.label = nextLabel;
				if (workCount === 0 && nextAppId.length > 0) payload.appId = nextAppId;
				if (nextSecret.length > 0) payload.appSecret = nextSecret;
				await send(payload, {
					account: true,
					mini: false
				});
			}
			async function saveMini() {
				if (busy) return;
				const miniId = mpAppId.trim();
				const miniSecret = mpAppSecret.trim();
				if (miniId.length > 0 !== miniSecret.length > 0) {
					reject("pair");
					return;
				}
				const payload = { op: "save-mini" };
				if (activeAccountId !== void 0) payload.accountId = activeAccountId;
				if (clearMini && miniId.length === 0 && miniSecret.length === 0) payload.clearMp = true;
				else if (miniId.length > 0 && miniSecret.length > 0) {
					payload.mpAppId = miniId;
					payload.mpAppSecret = miniSecret;
				}
				await send(payload, {
					account: false,
					mini: true
				});
			}
			async function removeAccount() {
				if (busy || activeAccountId === void 0 || workCount !== 0) return;
				setBusy(true);
				const mine = ++loadTicket.current;
				try {
					const result = await api.callAdapter("wx", "startLogin", JSON.stringify({
						op: "remove",
						accountId: activeAccountId
					}));
					if (mine !== loadTicket.current) return;
					accept(result);
					setConfirmRemove(false);
				} finally {
					setBusy(false);
				}
			}
			const hasAccount = activeAccountId !== void 0;
			const rosterEmpty = rosterReady && !hasAccount;
			const showMini = hasAccount || rosterEmpty;
			const bannerReason = saved?.reason;
			const showBanner = bannerReason !== void 0 && bannerReason !== "unconfigured" && bannerReason !== "whitelist" && (hasAccount || bannerReason === "pair");
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: "matrix-studio-page matrix-studio-config",
				"data-page": "config",
				"data-roster": rosterEmpty ? "empty" : hasAccount ? "account" : "loading",
				"data-probe": saved?.reason ?? "pending",
				"data-logged-in": saved?.loggedIn === true ? "true" : "false",
				children: [
					rosterEmpty ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "matrix-studio-config-empty",
						"data-empty": "roster",
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "matrix-studio-lead",
								children: t("wxConfigEmpty")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "matrix-studio-hint",
								children: t("wxConfigEmptyHint")
							}),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
								type: "button",
								className: "matrix-studio-primary",
								"data-action": "add-account",
								onClick: onAddAccount,
								children: t("addAccount")
							})
						]
					}) : hasAccount ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
						className: "matrix-studio-lead",
						children: t("wxConfigLead")
					}) : null,
					showBanner && saved !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
						className: "matrix-studio-banner",
						"data-tone": probeTone(saved),
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
							"data-probe": bannerReason,
							children: probeCopy(t, saved)
						})
					}) : null,
					hasAccount ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("form", {
						className: "matrix-studio-fields",
						onSubmit: (event) => {
							saveAccount(event);
						},
						children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("fieldset", { children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("legend", { children: t("accountSection") }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "matrix-studio-hint",
									children: t("accountIdentityHint")
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("accountName") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									"aria-label": t("accountName"),
									value: label,
									onChange: (event) => {
										setLabel(event.target.value);
									}
								})] }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "matrix-studio-masks",
									children: [saved?.appIdMask !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										"data-app-id-mask": saved.appIdMask,
										children: t("appIdMasked", { mask: saved.appIdMask })
									}) : null, saved?.secretMask !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
										"data-secret-mask": saved.secretMask,
										children: t("secretMasked", { mask: saved.secretMask })
									}) : null]
								}),
								workCount === 0 && !replacingAppId ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "matrix-studio-field-actions",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										"data-action": "replace-app-id",
										onClick: () => {
											setReplacingAppId(true);
										},
										children: t("replaceAppId")
									})
								}) : null,
								workCount === 0 && replacingAppId ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("appId") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									"aria-label": t("appId"),
									autoComplete: "off",
									spellCheck: false,
									placeholder: saved?.appIdMask ?? "",
									value: appId,
									onChange: (event) => {
										setAppId(event.target.value);
									}
								})] }) : null,
								workCount !== void 0 && workCount > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "matrix-studio-hint",
									"data-app-id": "locked",
									children: t("appIdLocked")
								}) : null,
								replacingSecret ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)(react_jsx_runtime.Fragment, { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("appSecret") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									"aria-label": t("appSecret"),
									type: "password",
									autoComplete: "off",
									placeholder: saved?.secretMask ?? "",
									value: appSecret,
									onChange: (event) => {
										setAppSecret(event.target.value);
									}
								})] }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "matrix-studio-hint",
									children: t("secretKeep")
								})] }) : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
									className: "matrix-studio-field-actions",
									children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
										type: "button",
										"data-action": "replace-secret",
										onClick: () => {
											setReplacingSecret(true);
										},
										children: t("replaceSecret")
									})
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "matrix-studio-field-actions",
									children: [
										/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
											type: "button",
											"data-action": "remove-account",
											disabled: workCount !== 0 || busy,
											onClick: () => {
												setConfirmRemove(true);
											},
											children: t("removeAccount")
										}),
										workCount !== void 0 && workCount > 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
											"data-remove": "blocked",
											children: t("removeAccountBlocked", { count: workCount })
										}) : null,
										confirmRemove && workCount === 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
											"data-confirm": "remove-account",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", { children: t("removeAccountConfirm") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
												type: "button",
												"data-action": "confirm-remove",
												disabled: busy,
												onClick: () => {
													removeAccount();
												},
												children: t("removeAccountNow")
											})]
										}) : null
									]
								})
							] }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("fieldset", { children: [
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("legend", { children: t("draftDefaults") }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "matrix-studio-hint",
									children: t("draftAccountHint")
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "matrix-studio-hint",
									children: t("draftStop")
								}),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("authorLabel") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									"aria-label": t("authorLabel"),
									autoComplete: "off",
									maxLength: 16,
									value: author,
									onChange: (event) => {
										setAuthor(event.target.value);
									}
								})] }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("contentSourceUrl") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									"aria-label": t("contentSourceUrl"),
									autoComplete: "off",
									inputMode: "url",
									spellCheck: false,
									placeholder: "https://",
									value: sourceUrl,
									onChange: (event) => {
										setSourceUrl(event.target.value);
									}
								})] }),
								/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
									className: "matrix-studio-checks",
									children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
										className: "matrix-studio-check",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("openComment") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
											"aria-label": t("openComment"),
											type: "checkbox",
											checked: openComment,
											onChange: (event) => {
												setOpenComment(event.target.checked);
											}
										})]
									}), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", {
										className: "matrix-studio-check",
										"data-locked": openComment ? "false" : "true",
										children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
											className: "matrix-studio-check-copy",
											children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("fansOnlyComment") }), openComment ? null : /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
												className: "matrix-studio-hint",
												children: t("fansOnlyNeedsComment")
											})]
										}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
											"aria-label": t("fansOnlyComment"),
											type: "checkbox",
											checked: openComment && fansOnly,
											disabled: !openComment,
											onChange: (event) => {
												setFansOnly(event.target.checked);
											}
										})]
									})]
								})
							] }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "matrix-studio-form-bar",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "submit",
									className: "matrix-studio-primary",
									"data-action": "save-account",
									disabled: busy,
									children: t("saveAccount")
								})
							})
						]
					}) : null,
					showMini ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("form", {
						className: "matrix-studio-fields",
						onSubmit: (event) => {
							event.preventDefault();
							saveMini();
						},
						children: /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("fieldset", { children: [
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("legend", { children: t("miniProgram") }),
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								className: "matrix-studio-hint",
								children: t("miniHint")
							}),
							saved?.mpAppIdMask !== void 0 || saved?.mpSecretMask !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "matrix-studio-masks",
								children: [saved?.mpAppIdMask !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
									"data-mp-app-id-mask": saved.mpAppIdMask,
									children: [
										t("mpAppId"),
										" ",
										saved.mpAppIdMask
									]
								}) : null, saved?.mpSecretMask !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("p", {
									"data-mp-secret-mask": saved.mpSecretMask,
									children: [
										t("mpAppSecret"),
										" ",
										saved.mpSecretMask
									]
								}) : null]
							}) : null,
							saved?.mpReason === void 0 && saved?.mpSecretMask !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								"data-mp-probe": "ok",
								children: t("mpSaved")
							}) : null,
							saved?.mpReason !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
								"data-mp-probe": saved.mpReason,
								children: probeCopy(t, {
									...saved,
									reason: saved.mpReason
								})
							}) : null,
							/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "matrix-studio-field-grid",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("mpAppId") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									"aria-label": t("mpAppId"),
									autoComplete: "off",
									spellCheck: false,
									placeholder: clearMini ? "" : saved?.mpAppIdMask ?? "",
									value: mpAppId,
									onChange: (event) => {
										setClearMini(false);
										setMpAppId(event.target.value);
									}
								})] }), /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("label", { children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", { children: t("mpAppSecret") }), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("input", {
									"aria-label": t("mpAppSecret"),
									type: "password",
									autoComplete: "off",
									placeholder: clearMini ? "" : saved?.mpSecretMask ?? "",
									value: mpAppSecret,
									onChange: (event) => {
										setClearMini(false);
										setMpAppSecret(event.target.value);
									}
								})] })]
							}),
							saved?.mpAppIdMask !== void 0 || saved?.mpSecretMask !== void 0 ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
								className: "matrix-studio-field-actions",
								children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "button",
									"data-action": "clear-mini",
									"aria-pressed": clearMini,
									onClick: () => {
										setClearMini((current) => !current);
										setMpAppId("");
										setMpAppSecret("");
									},
									children: clearMini ? t("undoClear") : t("clearCredentials")
								}), clearMini ? /* @__PURE__ */ (0, react_jsx_runtime.jsx)("p", {
									className: "matrix-studio-hint",
									"data-clear": "mini",
									children: t("clearMiniPending")
								}) : null]
							}) : null,
							/* @__PURE__ */ (0, react_jsx_runtime.jsx)("div", {
								className: "matrix-studio-form-bar",
								children: /* @__PURE__ */ (0, react_jsx_runtime.jsx)("button", {
									type: "submit",
									"data-action": "save-mini",
									disabled: busy,
									children: t("saveMini")
								})
							})
						] })
					}) : null
				]
			});
		}
		function probeTone(outcome) {
			if (outcome.reason === "ok" || outcome.reason === void 0 && outcome.status === "ready") return "ok";
			if (outcome.reason === "unconfigured" || outcome.reason === void 0) return "idle";
			return "warn";
		}
		function probeCopy(t, outcome) {
			switch (outcome.reason) {
				case "ok": return t("probeOk");
				case "credentials": return t("probeCredentials");
				case "permission": return t("probePermission");
				case "whitelist": return t("probeWhitelist");
				case "platform": return t("probePlatform", { detail: outcome.detail ?? "" });
				case "network": return t("probeNetwork");
				case "cover": return t("needCover");
				case "pending": return t("deliverNeedsClean");
				case "empty": return t("draftEmpty");
				case "unconfigured": return t("probeUnconfigured");
				case "source-url": return t("sourceUrlInvalid");
				case "pair": return t("credentialPair");
				case "duplicate": return t("duplicateAppId");
				case "has-works": return t("hasWorks");
				default: return outcome.status === "ready" ? t("probeOk") : t("draftFailed");
			}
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
		function CreatePage({ t, api, channel, selected, controls, login, publishNotice, publishFailure, onAccept, onOpenConfig, onDeliver, onWriteDraft, accountLabel }) {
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
			const wxDraft = channel === "wx" && work.channel === "wx" && login !== void 0 && login.status !== "unavailable" ? {
				available: login.loggedIn === true,
				...publishNotice !== void 0 ? { notice: publishNotice } : {},
				...login.draftSourceUrl !== void 0 && login.draftSourceUrl.length > 0 ? { defaultSourceUrl: login.draftSourceUrl } : {},
				onOpenConfig,
				onWrite: (cover, sourceUrl) => {
					onWriteDraft(cover, sourceUrl);
				}
			} : void 0;
			const publish = work.channel === "xhs" && login !== void 0 && login.status !== "unavailable" ? {
				...login.nickname !== void 0 ? { account: login.nickname } : {},
				...publishNotice !== void 0 ? { notice: publishNotice } : {},
				...publishFailure === "captcha" || publishFailure === "logged-out" || publishFailure === "not-installed" ? { blocked: publishFailure } : login.loggedIn === false ? { blocked: "logged-out" } : {},
				onFill: () => {
					onDeliver("fill");
				},
				onSubmit: () => {
					onDeliver("submit");
				},
				onOpenConfig
			} : void 0;
			return /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("section", {
				className: "matrix-studio-page",
				"data-page": "create",
				children: [
					/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("div", {
						className: "matrix-studio-meta",
						children: [/* @__PURE__ */ (0, react_jsx_runtime.jsxs)("span", {
							className: "matrix-studio-chip",
							"data-channel": work.channel,
							children: [/* @__PURE__ */ (0, react_jsx_runtime.jsx)(Glyph, {
								name: CHANNEL_GLYPH[work.channel],
								size: 13
							}), accountLabel ?? t(CHANNEL_LABEL[work.channel])]
						}), /* @__PURE__ */ (0, react_jsx_runtime.jsx)("span", {
							className: "matrix-studio-status",
							"data-status": work.status,
							children: t(STATUS_LABEL[work.status])
						})]
					}),
					editing ? /* @__PURE__ */ (0, react_jsx_runtime.jsxs)("form", {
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
					}) : null,
					/* @__PURE__ */ (0, react_jsx_runtime.jsx)(CreationCanvas, {
						t,
						work,
						title,
						actions: /* @__PURE__ */ (0, react_jsx_runtime.jsx)(WorkActions, {
							t,
							work,
							controls
						}),
						completeTurn: api.completeTurn,
						onAccept: (patch) => onAccept(work.id, patch),
						...publish !== void 0 ? { publish } : {},
						...wxDraft !== void 0 ? { wxDraft } : {}
					})
				]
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
		//#region src/shell/index.ts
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
					createWork: (channel, accountId) => unwrap(studioCtx.remote.studio.createWork(channel, accountId ?? "")),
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