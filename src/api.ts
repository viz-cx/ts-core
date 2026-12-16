import type { Transport } from './transport';
import type { AccountName } from './types';

export interface DynamicGlobalProperties {
  head_block_number: number;
  head_block_id: string;
  time: string;
  current_validator: string;
  /** @deprecated Renamed to {@link DynamicGlobalProperties.current_validator}
   * in the viz-cpp-node witness→validator migration. The node now emits
   * `current_validator`; this alias is kept only for older nodes. */
  current_witness?: string;
  total_pow?: number;
  total_vesting_fund?: string;
  total_vesting_shares?: string;
  /** HF16 round anchor. */
  round_anchor_time?: string;
  round_anchor_round?: number;
  /** HF17. */
  emergency_schedule_size_on_entry?: number;
  [k: string]: unknown;
}

export interface Account {
  id: number;
  name: AccountName;
  owner: unknown;
  active: unknown;
  regular: unknown;
  memo_key: string;
  json_metadata: string;
  balance: string;
  vesting_shares: string;
  energy: number;
  [k: string]: unknown;
}

export interface Block {
  previous: string;
  timestamp: string;
  validator: string;
  /** @deprecated Renamed to {@link Block.validator} in the witness→validator
   * migration. The node now emits `validator`; kept only for older nodes. */
  witness?: string;
  transaction_merkle_root: string;
  extensions: unknown[];
  validator_signature: string;
  /** @deprecated Renamed to {@link Block.validator_signature}. */
  witness_signature?: string;
  transactions: unknown[];
  block_id: string;
  signing_key: string;
  transaction_ids: string[];
  [k: string]: unknown;
}

export type AccountHistoryItem = {
  trx_id: string;
  block: number;
  trx_in_block: number;
  op_in_trx: number;
  virtual_op: number;
  timestamp: string;
  op: readonly [string, Record<string, unknown>];
};

/** A principal's agent row (HF15) as returned by `get_agent_permissions`; expired rows are included. */
export interface AgentPermission {
  account: string;
  agent_name: string;
  agent_key: string;
  operations: string[];
  /** `'1970-01-01T00:00:00'` = perpetual. */
  expiration: string;
  addons: string[];
  /** Past expiration at head block time: grants nothing. */
  expired: boolean;
}

/**
 * Derives `expired` for a row returned by `getAgentPermissions`.
 *
 * The node keeps expired rows in the response, and `expiration` is
 * `'1970-01-01T00:00:00'` for a perpetual grant, so the comparison must be
 * done against the current head-block time rather than trusting any cached
 * boolean. Exported as a pure function so it can be unit-tested without a
 * transport; callers pass the head timestamp explicitly.
 */
export function isAgentPermissionExpired(permission: AgentPermission, headTime: string): boolean
{
  if (permission.expiration === '1970-01-01T00:00:00') {
    return false;
  }
  return Date.parse(permission.expiration) <= Date.parse(headTime);
}

export interface ReadApi {
  getDynamicGlobalProperties(): Promise<DynamicGlobalProperties>;
  getAccounts(names: ReadonlyArray<AccountName | string>): Promise<Account[]>;
  lookupAccountNames(names: ReadonlyArray<AccountName | string>): Promise<(Account | null)[]>;
  getBlock(blockNum: number): Promise<Block | null>;
  getBlockHeader(blockNum: number): Promise<Pick<Block, 'previous' | 'timestamp' | 'validator' | 'witness'> | null>;
  getAccountHistory(name: AccountName | string, from: number, limit: number): Promise<Array<readonly [number, AccountHistoryItem]>>;
  getOpsInBlock(blockNum: number, onlyVirtual: boolean): Promise<AccountHistoryItem[]>;
  getKeyReferences(keys: string[]): Promise<string[][]>;
  getAgentPermissions(account: AccountName | string): Promise<AgentPermission[]>;
  getValidatorByAccount(account: AccountName | string): Promise<unknown>;
  getActiveValidators(): Promise<string[]>;
  /** @deprecated Prefer {@link ReadApi.getValidatorByAccount}. */
  getWitnessByAccount(account: AccountName | string): Promise<unknown>;
  /** @deprecated Prefer {@link ReadApi.getActiveValidators}. */
  getActiveWitnesses(): Promise<string[]>;
}

// As of viz-cpp-node's witness→validator migration the API namespace is
// `validator_api`. Old `witness_*` method names remain as server-side aliases
// for one release cycle; we route both new and deprecated client methods
// through the new namespace so users hit a single working code path.
export function createReadApi(t: Transport): ReadApi {
  return {
    getDynamicGlobalProperties: () => t.call('database_api.get_dynamic_global_properties', []),
    getAccounts:                (names) => t.call('database_api.get_accounts', [names.slice()]),
    lookupAccountNames:         (names) => t.call('database_api.lookup_account_names', [names.slice()]),
    getBlock:                   (n) => t.call('database_api.get_block', [n]),
    getBlockHeader:             (n) => t.call('database_api.get_block_header', [n]),
    getAccountHistory:          (n, from, limit) => t.call('account_history.get_account_history', [n, from, limit]),
    getOpsInBlock:              (n, onlyVirtual) => t.call('operation_history.get_ops_in_block', [n, onlyVirtual]),
    getKeyReferences:           (keys) => t.call('account_by_key.get_key_references', [keys]),
    getAgentPermissions:        (a) => t.call('database_api.get_agent_permissions', [a]),
    getValidatorByAccount:      (a) => t.call('validator_api.get_validator_by_account', [a]),
    getActiveValidators:        () => t.call('validator_api.get_active_validators', []),
    getWitnessByAccount:        (a) => t.call('validator_api.get_witness_by_account', [a]),
    getActiveWitnesses:         () => t.call('validator_api.get_active_witnesses', []),
  };
}
