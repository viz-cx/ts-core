import type { OperationMap, OperationName } from './registry';
import type { TransactionResult } from '../types';

export type CuratedMethod<Op extends OperationName, Implicit extends keyof OperationMap[Op]> =
  (args: Omit<OperationMap[Op], Implicit>) => Promise<TransactionResult>;

export interface CuratedClient {
  // ─── Hot-path v1 ────────────────────────────────────────────
  transfer:              CuratedMethod<'transfer',                'from'>;
  transferToVesting:     CuratedMethod<'transfer_to_vesting',     'from'>;
  withdrawVesting:       CuratedMethod<'withdraw_vesting',        'account'>;
  delegateVestingShares: CuratedMethod<'delegate_vesting_shares', 'delegator'>;
  /**
   * @deprecated Prefer {@link CuratedClient.accountValidatorVote}. As of viz-js-lib
   * 0.12.4 this routes through the `account_validator_vote` serializer and the wire
   * field is `validator` (already reflected in the args type).
   */
  accountWitnessVote:    CuratedMethod<'account_witness_vote',    'account'>;
  accountValidatorVote:  CuratedMethod<'account_validator_vote',  'account'>;
  award:                 CuratedMethod<'award',                   'initiator'>;
  fixedAward:            CuratedMethod<'fixed_award',             'initiator'>;
  custom:                CuratedMethod<'custom',                  never>;

  // ─── Account management ─────────────────────────────────────
  accountUpdate:         CuratedMethod<'account_update',          'account'>;
  accountMetadata:       CuratedMethod<'account_metadata',        'account'>;
  accountCreate:         CuratedMethod<'account_create',          'creator'>;
  /** @deprecated Prefer {@link CuratedClient.accountValidatorProxy}. */
  accountWitnessProxy:   CuratedMethod<'account_witness_proxy',   'account'>;
  accountValidatorProxy: CuratedMethod<'account_validator_proxy', 'account'>;

  // ─── Vesting routes ─────────────────────────────────────────
  setWithdrawVestingRoute: CuratedMethod<'set_withdraw_vesting_route', 'fromAccount'>;

  // ─── Witness / Validator ────────────────────────────────────
  /** @deprecated Prefer {@link CuratedClient.validatorUpdate}. */
  witnessUpdate:                   CuratedMethod<'witness_update',                    'owner'>;
  validatorUpdate:                 CuratedMethod<'validator_update',                  'owner'>;
  setRewardSharing:                CuratedMethod<'set_reward_sharing',                'owner'>;
  chainPropertiesUpdate:           CuratedMethod<'chain_properties_update',           'owner'>;
  versionedChainPropertiesUpdate:  CuratedMethod<'versioned_chain_properties_update', 'owner'>;

  // ─── Proposals ──────────────────────────────────────────────
  proposalCreate: CuratedMethod<'proposal_create', 'author'>;
  proposalUpdate: CuratedMethod<'proposal_update', 'author'>;
  proposalDelete: CuratedMethod<'proposal_delete', 'requester'>;

  // ─── Escrow ─────────────────────────────────────────────────
  escrowTransfer: CuratedMethod<'escrow_transfer', 'from'>;
  escrowDispute:  CuratedMethod<'escrow_dispute',  'who'>;
  escrowRelease:  CuratedMethod<'escrow_release',  'who'>;
  escrowApprove:  CuratedMethod<'escrow_approve',  'who'>;

  // ─── Committee ──────────────────────────────────────────────
  committeeWorkerCreateRequest: CuratedMethod<'committee_worker_create_request', 'creator'>;
  committeeWorkerCancelRequest: CuratedMethod<'committee_worker_cancel_request', 'creator'>;
  committeeVoteRequest:         CuratedMethod<'committee_vote_request',         'voter'>;

  // ─── Subscriptions ──────────────────────────────────────────
  paidSubscribe:      CuratedMethod<'paid_subscribe',      'subscriber'>;
  setPaidSubscription: CuratedMethod<'set_paid_subscription', 'account'>;

  // ─── Invites ────────────────────────────────────────────────
  createInvite:       CuratedMethod<'create_invite',       'creator'>;
  claimInviteBalance: CuratedMethod<'claim_invite_balance', 'initiator'>;
  inviteRegistration: CuratedMethod<'invite_registration', 'initiator'>;
  useInviteBalance:   CuratedMethod<'use_invite_balance',  'initiator'>;

  // ─── Account recovery ───────────────────────────────────────
  requestAccountRecovery: CuratedMethod<'request_account_recovery', 'recoveryAccount'>;
  recoverAccount:         CuratedMethod<'recover_account',          'accountToRecover'>;
  changeRecoveryAccount:  CuratedMethod<'change_recovery_account',  'accountToRecover'>;

  // ─── Account marketplace ────────────────────────────────────
  setAccountPrice:    CuratedMethod<'set_account_price',    'account'>;
  setSubaccountPrice: CuratedMethod<'set_subaccount_price', 'account'>;
  buyAccount:         CuratedMethod<'buy_account',          'buyer'>;
  targetAccountSale:  CuratedMethod<'target_account_sale',  'account'>;

  // ─── Prediction markets (HF14) ──────────────────────────────
  pmOracleRegister:       CuratedMethod<'pm_oracle_register', 'owner'>;
  pmOracleUpdate:         CuratedMethod<'pm_oracle_update', 'owner'>;
  pmCreateMarket:         CuratedMethod<'pm_create_market', 'creator'>;
  pmOracleAcceptMarket:   CuratedMethod<'pm_oracle_accept_market', 'oracle'>;
  pmPlaceBet:             CuratedMethod<'pm_place_bet', 'account'>;
  pmCommitBet:            CuratedMethod<'pm_commit_bet', 'account'>;
  pmRevealBet:            CuratedMethod<'pm_reveal_bet', 'account'>;
  pmCancelBet:            CuratedMethod<'pm_cancel_bet', 'account'>;
  pmAddLiquidity:         CuratedMethod<'pm_add_liquidity', 'provider'>;
  pmWithdrawLiquidity:    CuratedMethod<'pm_withdraw_liquidity', 'provider'>;
  pmResolveMarket:        CuratedMethod<'pm_resolve_market', 'oracle'>;
  pmNoContest:            CuratedMethod<'pm_no_contest', 'oracle'>;
  pmDisputeCreate:        CuratedMethod<'pm_dispute_create', 'disputer'>;
  /** Requires regular authority (active also satisfies it). */
  pmDisputeVote:          CuratedMethod<'pm_dispute_vote', 'voter'>;
  pmDisputeResolve:       CuratedMethod<'pm_dispute_resolve', 'resolver'>;
  pmTransferPosition:     CuratedMethod<'pm_transfer_position', 'from'>;
  pmLazyDeposit:          CuratedMethod<'pm_lazy_deposit', 'account'>;
  pmLazyWithdraw:         CuratedMethod<'pm_lazy_withdraw', 'account'>;
  pmLeverageOpen:         CuratedMethod<'pm_leverage_open', 'account'>;
  pmLeverageClose:        CuratedMethod<'pm_leverage_close', 'account'>;
  pmLeverageConvert:      CuratedMethod<'pm_leverage_convert', 'account'>;
  pmDisputeOracleRespond: CuratedMethod<'pm_dispute_oracle_respond', 'oracle'>;
  pmUnban:                CuratedMethod<'pm_unban', 'resolver'>;
  setAgentPermission:     CuratedMethod<'set_agent_permission', 'account'>;
}

export const CURATED_METHOD_TO_OP: Record<keyof CuratedClient, OperationName> = {
  transfer: 'transfer',
  transferToVesting: 'transfer_to_vesting',
  withdrawVesting: 'withdraw_vesting',
  delegateVestingShares: 'delegate_vesting_shares',
  accountWitnessVote: 'account_witness_vote',
  accountValidatorVote: 'account_validator_vote',
  award: 'award',
  fixedAward: 'fixed_award',
  custom: 'custom',
  accountUpdate: 'account_update',
  accountMetadata: 'account_metadata',
  accountCreate: 'account_create',
  accountWitnessProxy: 'account_witness_proxy',
  accountValidatorProxy: 'account_validator_proxy',
  setWithdrawVestingRoute: 'set_withdraw_vesting_route',
  witnessUpdate: 'witness_update',
  validatorUpdate: 'validator_update',
  setRewardSharing: 'set_reward_sharing',
  chainPropertiesUpdate: 'chain_properties_update',
  versionedChainPropertiesUpdate: 'versioned_chain_properties_update',
  proposalCreate: 'proposal_create',
  proposalUpdate: 'proposal_update',
  proposalDelete: 'proposal_delete',
  escrowTransfer: 'escrow_transfer',
  escrowDispute: 'escrow_dispute',
  escrowRelease: 'escrow_release',
  escrowApprove: 'escrow_approve',
  committeeWorkerCreateRequest: 'committee_worker_create_request',
  committeeWorkerCancelRequest: 'committee_worker_cancel_request',
  committeeVoteRequest: 'committee_vote_request',
  paidSubscribe: 'paid_subscribe',
  setPaidSubscription: 'set_paid_subscription',
  createInvite: 'create_invite',
  claimInviteBalance: 'claim_invite_balance',
  inviteRegistration: 'invite_registration',
  useInviteBalance: 'use_invite_balance',
  requestAccountRecovery: 'request_account_recovery',
  recoverAccount: 'recover_account',
  changeRecoveryAccount: 'change_recovery_account',
  setAccountPrice: 'set_account_price',
  setSubaccountPrice: 'set_subaccount_price',
  buyAccount: 'buy_account',
  targetAccountSale: 'target_account_sale',
  pmOracleRegister: 'pm_oracle_register',
  pmOracleUpdate: 'pm_oracle_update',
  pmCreateMarket: 'pm_create_market',
  pmOracleAcceptMarket: 'pm_oracle_accept_market',
  pmPlaceBet: 'pm_place_bet',
  pmCommitBet: 'pm_commit_bet',
  pmRevealBet: 'pm_reveal_bet',
  pmCancelBet: 'pm_cancel_bet',
  pmAddLiquidity: 'pm_add_liquidity',
  pmWithdrawLiquidity: 'pm_withdraw_liquidity',
  pmResolveMarket: 'pm_resolve_market',
  pmNoContest: 'pm_no_contest',
  pmDisputeCreate: 'pm_dispute_create',
  pmDisputeVote: 'pm_dispute_vote',
  pmDisputeResolve: 'pm_dispute_resolve',
  pmTransferPosition: 'pm_transfer_position',
  pmLazyDeposit: 'pm_lazy_deposit',
  pmLazyWithdraw: 'pm_lazy_withdraw',
  pmLeverageOpen: 'pm_leverage_open',
  pmLeverageClose: 'pm_leverage_close',
  pmLeverageConvert: 'pm_leverage_convert',
  pmDisputeOracleRespond: 'pm_dispute_oracle_respond',
  pmUnban: 'pm_unban',
  setAgentPermission: 'set_agent_permission',
};

export const CURATED_IMPLICIT_FIELD: Partial<Record<keyof CuratedClient, string>> = {
  transfer: 'from',
  transferToVesting: 'from',
  withdrawVesting: 'account',
  delegateVestingShares: 'delegator',
  accountWitnessVote: 'account',
  accountValidatorVote: 'account',
  award: 'initiator',
  fixedAward: 'initiator',
  accountUpdate: 'account',
  accountMetadata: 'account',
  accountCreate: 'creator',
  accountWitnessProxy: 'account',
  accountValidatorProxy: 'account',
  setWithdrawVestingRoute: 'fromAccount',
  witnessUpdate: 'owner',
  validatorUpdate: 'owner',
  setRewardSharing: 'owner',
  chainPropertiesUpdate: 'owner',
  versionedChainPropertiesUpdate: 'owner',
  proposalCreate: 'author',
  proposalUpdate: 'author',
  proposalDelete: 'requester',
  escrowTransfer: 'from',
  escrowDispute: 'who',
  escrowRelease: 'who',
  escrowApprove: 'who',
  committeeWorkerCreateRequest: 'creator',
  committeeWorkerCancelRequest: 'creator',
  committeeVoteRequest: 'voter',
  paidSubscribe: 'subscriber',
  setPaidSubscription: 'account',
  createInvite: 'creator',
  claimInviteBalance: 'initiator',
  inviteRegistration: 'initiator',
  useInviteBalance: 'initiator',
  requestAccountRecovery: 'recoveryAccount',
  recoverAccount: 'accountToRecover',
  changeRecoveryAccount: 'accountToRecover',
  setAccountPrice: 'account',
  setSubaccountPrice: 'account',
  buyAccount: 'buyer',
  targetAccountSale: 'account',
  pmOracleRegister: 'owner',
  pmOracleUpdate: 'owner',
  pmCreateMarket: 'creator',
  pmOracleAcceptMarket: 'oracle',
  pmPlaceBet: 'account',
  pmCommitBet: 'account',
  pmRevealBet: 'account',
  pmCancelBet: 'account',
  pmAddLiquidity: 'provider',
  pmWithdrawLiquidity: 'provider',
  pmResolveMarket: 'oracle',
  pmNoContest: 'oracle',
  pmDisputeCreate: 'disputer',
  pmDisputeVote: 'voter',
  pmDisputeResolve: 'resolver',
  pmTransferPosition: 'from',
  pmLazyDeposit: 'account',
  pmLazyWithdraw: 'account',
  pmLeverageOpen: 'account',
  pmLeverageClose: 'account',
  pmLeverageConvert: 'account',
  pmDisputeOracleRespond: 'oracle',
  pmUnban: 'resolver',
  setAgentPermission: 'account',
};
