# 矩阵工坊 · matrix-studio

`matrix-studio` 是 deepseek-harness 的宿主插件，在中栏提供一个工作台。领域共用同一套壳：作品按领域登记，写在当前 profile 里，不绑定某一场会话。

多媒体运营是第一个启用的领域，不是这个工程的全部。电商、办公和股票只显示稍后开放，不能新建作品。以后的领域接在同一套导航、作品库和渠道适配器上。

左侧栏一行「矩阵工坊」打开中栏。没有打开会话也可以进入。多媒体运营里可以切换小红书和公众号；每个渠道有配置、发现、创作三页。配置和发现不属于某一篇作品的状态。

## 环境

版本对齐宿主仓库 `/Users/soso/codes/agent/deepseek-harness` 当前的 `0.2.3-alpha.2`。

| 项 | 要求 |
| --- | --- |
| Node.js | `^24.22.3 \|\| >=26.13.1` |
| pnpm | `>=11`（本仓库钉在 `pnpm@11.28.5`） |
| 宿主 dsh | `>=0.2.3-alpha.2 <0.3.0` |
| cordis | `4.2.0-alpha.1` |
| `@deepseek-ai/dsh-*` | `0.2.3-alpha.2` |

宿主包由宿主提供，插件不重复打包。具体范围见 `package.json` 的 `peerDependencies`。

## 编译与打包

```bash
pnpm install
pnpm test
pnpm run build          # tsc 写出 lib/；tsdown 把网页端打成 lib/client/index.js
pnpm run check:lib      # 再 build 一次，并核对 lib/ 是否都已提交
pnpm pack               # 生成 matrix-studio-<version>.tgz
```

编完应有 `lib/host/index.js`，以及网页端 `lib/client/index.js`。后者是 `window.__ModuleLoader__.load` 工厂，不是 `tsc` 直接吐出的 ESM。`lib/` 随仓库提交，Git 直装用的就是它。包内没有安装期脚本，pnpm 11 不会拦。改完源码要重新 `pnpm run build`，并把 `lib/` 一起提交。

验包：

```bash
pnpm run build && pnpm pack
tar -tzf matrix-studio-*.tgz | head -40
```

清单里要有 `package/lib/`。

## 安装到 deepseek-harness

装的是已构建的包，安装方不用再 build。`pnpm add matrix-studio` 只进 `node_modules`，不会启用宿主插件。要用中栏，走 `dsh plugin add`。

已安装全局 `dsh` 时：

```bash
dsh plugin --profile <profile> add matrix-studio
# 本地目录：dsh plugin --profile web add /path/to/matrix-studio
# 本地包：  dsh plugin --profile web add ./matrix-studio-<version>.tgz
# Git 直装：dsh plugin --profile web add github:soso-deepseek-harness-plugins/matrix-studio

dsh web
```

只有宿主源码、没有全局 `dsh` 时，在宿主根目录用 `pnpm dsh`。不要改宿主仓库本身。

```bash
cd /path/to/deepseek-harness
pnpm dsh plugin --profile web add /path/to/matrix-studio
pnpm dsh --profile web --dump-config    # 应能看到 matrix-studio
pnpm dsh web
```

左侧栏出现「矩阵工坊」。点开即是中栏，不需要先选一场会话。

Desktop 的 profile 固定是 `desktop`，应用在跑时 profile 有写锁：先完全退出，再 `plugin add`，然后重开。`DSH_HOME` 要和启动时一致。步骤见 [docs/publish-install.md](docs/publish-install.md)。

## 卸载

卸的是宿主插件层，不是 `pnpm remove`。

```bash
dsh plugin --profile <profile> remove matrix-studio
```

只有宿主源码时：

```bash
cd /path/to/deepseek-harness
pnpm dsh plugin --profile <profile> remove matrix-studio
```

应用在跑时先退出再卸。卸完后 Web 刷新或重启，Desktop 重开。`dsh --profile <profile> --dump-config` 里不应再有 `matrix-studio`。

`remove` 不删除 profile 里已经写过的作品和密钥文件：

```text
$DSH_HOME/profiles/<profile>/matrix-studio/
```

要连作品一起清掉，再手动删这个目录。

## 收录进 dsh-market

dsh-market 不收插件条目。目录来自 [awesome-dsh-plugin/awesome-dsh-plugin](https://github.com/awesome-dsh-plugin/awesome-dsh-plugin)。`scripts/submit-market.sh` 会检查清单、fork、写条目、推送并开 PR。

```bash
./scripts/submit-market.sh --dry-run
./scripts/submit-market.sh
./scripts/submit-market.sh -y
```

前置是 `gh auth login`。默认分类是 `workflow`，仓库 owner 是 `soso-deepseek-harness-plugins`。评审看的是 GitHub 上的 `main`：先 `pnpm run build`，把 `lib/` 提交并推送，再跑脚本。

## 目录

```text
src/
├── shared/          领域、作品、块、证据、补丁、适配器结果
├── host/            插件入口、作品库、密钥文件、适配器调度、Remote
├── channels/        小红书与公众号适配器（当前都返回不可用）
└── client/          中栏壳：领域、渠道、三页
scripts/
├── check-lib.mjs        核对 lib/ 是否已提交
└── submit-market.sh     向 awesome-dsh-plugin 提交收录 PR
```

## 文档

编译、打包、安装、卸载、Desktop 联调和常见问题：[docs/publish-install.md](docs/publish-install.md)。

界面总图：[docs/technical-design.html](docs/technical-design.html)。

## 协议

Apache-2.0，见 [LICENSE](LICENSE)。
