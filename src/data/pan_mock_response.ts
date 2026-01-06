import { PanResponse } from "../api/types.gen";

export const PAN_MOCK_RESPONSE: PanResponse = {
  panNumber: "ABCDE1234F",
  fullName: "John Doe",
  dateOfBirth: "1990-01-01",
  fatherName: "Jane Doe",
  status: "Verified",
  lastUpdated: "2023-05-15T10:30:00Z"
};


export const PAN_MOCK_RESPONSE_LIST : PanResponse[] = [
  {
    panNumber: "ABCDE1234F",
    fullName: "John Doe",
    dateOfBirth: "1990-01-01",
    fatherName: "Jane Doe",
    status: "Active",
    lastUpdated: "2023-05-15T10:30:00Z"
  },
  {
    panNumber: "PQRST6789L",
    fullName: "Alice Smith",
    dateOfBirth: "1985-06-15",
    fatherName: "Robert Smith",
    status: "Inactive",
    lastUpdated: "2023-05-10T14:20:00Z"
  },
  {
    panNumber: "WXYZA4321M",
    fullName: "Bob Johnson",
    dateOfBirth: "1978-11-30",
    fatherName: "Michael Johnson",
    status: "Inactive",
    lastUpdated: "2023-05-12T09:45:00Z"
  },
  {
    panNumber: "WXYZA4321D",
    fullName: "Will Johnson",
    dateOfBirth: "1978-11-30",
    fatherName: "Michael Johnson",
    status: "Suspended",
    lastUpdated: "2023-05-12T09:45:00Z"
  },
  {
    panNumber: "WXYZA4321G",
    fullName: "Will Johnson",
    dateOfBirth: "1978-11-30",
    fatherName: "Michael Johnson",
    lastUpdated: "2023-05-12T09:45:00Z"
  }

];