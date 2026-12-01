/**
 * Process boundary for xiaohongshu-skill.
 * The CLI keeps its own profile. This module does not write the host profile.
 * Unit tests never spawn it: Vitest is refused unless XHS_CLI_ALLOW=1.
 */
import { type CliOutput } from './notes.js';
export interface QrWait {
    path?: string;
    output?: CliOutput;
}
export interface RunningCommand {
    waitForQr(timeoutMs: number): Promise<QrWait>;
    stop(): void;
}
export interface XhsCli {
    probe(): Promise<{
        installed: boolean;
        runtime?: string;
    }>;
    run(args: string[]): Promise<CliOutput>;
    start(args: string[]): RunningCommand;
    install(): Promise<CliOutput & {
        runtime?: string;
    }>;
    readQr(filePath: string): Promise<string | undefined>;
}
/** Read a PNG or JPEG the CLI wrote. Anything else, including a cookie file, is ignored. */
export declare function readQrImage(filePath: string): Promise<string | undefined>;
/** CLI used by the real adapter. Tests get a stand-in instead of this object. */
export declare function createProcessCli(): XhsCli;
//# sourceMappingURL=cli.d.ts.map