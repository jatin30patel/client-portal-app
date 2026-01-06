// src/services/IBankService.ts
import { PanResponse, FixedDepositResponse } from '../../api/types.gen';

export interface IBankService {
  getFixedDeposits(): Promise<FixedDepositResponse | undefined>;
  retrievePanDetails(panNumber: string): Promise<PanResponse | undefined>;
}