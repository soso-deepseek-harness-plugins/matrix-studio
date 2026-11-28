/**
 * Probe: can this plugin create a session for one work and submit a turn on it?
 *
 * `ctx.sessions.create` exists on `@deepseek-ai/dsh-session`, which this package
 * does not depend on. That call opens an empty session log. The service has no
 * method that submits a turn. Submitting a prompt is `SessionFace.prompt` on
 * `@deepseek-ai/dsh-api-session-controller`, which is not installed here, and it
 * addresses the caller-scoped chat rather than a session this plugin creates.
 *
 * There is no tool-registration package in this plugin's dependencies.
 * When the host later provides a registry, `registerPatchTool` installs 提出块编辑.
 * Otherwise `turnFromPayload` parses that same object. This module does not call a model.
 */
import { type TurnResult } from '../shared/patch.js';
export declare function unavailableTurn(): TurnResult;
/** Normalize a supplied payload. This does not contact the host or a model. */
export declare function turnFromPayload(input: unknown): TurnResult;
//# sourceMappingURL=turn.d.ts.map