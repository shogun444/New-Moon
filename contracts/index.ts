import { CompiledContract } from '@midnight-ntwrk/midnight-js-protocol/compact-js';
import type { WitnessContext } from '@midnight-ntwrk/compact-runtime';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

export {
  Contract,
  ledger,
  pureCircuits,
  type Ledger,
  type ImpureCircuits,
  type PureCircuits,
} from './managed/feedback-board/contract/index.js';

import { Contract, type Witnesses } from './managed/feedback-board/contract/index.js';

const currentDir = path.resolve(path.dirname(fileURLToPath(import.meta.url)));
export const zkConfigPath = path.resolve(currentDir, 'managed', 'feedback-board');

// Derive a deterministic secret from wallet seed (placeholder for real wallet integration)
const LOCAL_SECRET = new Uint8Array(32);
LOCAL_SECRET[31] = 0x01;

const witnesses: Witnesses<{}> = {
  localSecret(context: WitnessContext<unknown, {}>): [{}, Uint8Array] {
    return [context.privateState, LOCAL_SECRET];
  },
};

export const CompiledFeedbackBoardContract = CompiledContract.make(
  'FeedbackBoardContract',
  Contract,
).pipe(
  CompiledContract.withWitnesses(witnesses),
  CompiledContract.withCompiledFileAssets(zkConfigPath),
);
