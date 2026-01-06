// src/services/ServerBankService.ts
import { IBankService } from '../IBankService';
import { Fd, PanManagement} from '../../../api/sdk.gen';
import { FixedDepositResponse, PanResponse } from '../../../api/types.gen';

export class ServerBankService implements IBankService {
  async getFixedDeposits(): Promise<FixedDepositResponse | undefined> {
    const response = await Fd.getFixedDiposits();
    return response.data; // Axios returns data in the .data property
  }

  async retrievePanDetails(panNumber: string): Promise<PanResponse | undefined> {
    const response = await PanManagement.retrievePanDetails({ body: { panNumber } }  );
    return response.data; // Axios returns data in the .data property
  }
}