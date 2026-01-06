// src/services/MockBankService.ts
import { IBankService } from '../IBankService';
import { FixedDepositResponse, PanResponse, ApiError } from '../../../api/types.gen';
import { FIXED_DEPOSIT_RESPONSE } from '../../../data/fixed_deposite_list_response';
import { PAN_MOCK_RESPONSE_LIST } from '../../../data/pan_mock_response';

const MOCK_DATA: FixedDepositResponse = FIXED_DEPOSIT_RESPONSE
export class MockBankService implements IBankService {
  async getFixedDeposits(): Promise<FixedDepositResponse | undefined> {
    // Simulate network delay
    return new Promise((resolve) => {
      setTimeout(() => resolve(MOCK_DATA), 100);
    });
  }

  async retrievePanDetails(panNumber: string): Promise<PanResponse | undefined> {
    // Simulate network delay
    const panResponse = PAN_MOCK_RESPONSE_LIST.find(item => item.panNumber === panNumber);
    if (!panResponse) {
      const apiError : ApiError = {
        code: 'PAN_NOT_FOUND',
        message: "PAN details not found",
        details: `No PAN details found for PAN number: ${panNumber}`
      };
      return new Promise((_, reject) => {
        setTimeout(() => {
          reject({
            status: 404,
            data: apiError
          });
        }, 100);
      });
    }
    return new Promise((resolve) => {
      setTimeout(() => resolve(panResponse), 100);
    });
  }
}