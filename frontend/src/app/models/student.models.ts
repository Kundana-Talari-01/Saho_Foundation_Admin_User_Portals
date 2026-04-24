export interface StudentLoginResponse {
  token: string;
  sahoId: string;
  name: string;
  role: string;
}

export interface StudentProfile {
  id: number;
  sahoId: string;
  name: string;
  gender: string;
  age: number;
  dateOfBirth: string;
  studentClass: string;
  aadhaar: string;
  phoneNumber: string;
  orphanStatus: string;
  guardianName: string;
  whoDied: string;
  caste: string;
  photoUrl: string;
  villageName: string;
  mandalName: string;
  districtName: string;
  stateName: string;
  sponsor: SponsorBasic;
}

export interface SponsorBasic {
  id: number;
  name: string;
  role: string;
  location: string;
  status: string;
  email: string;
  membersSponsored: number;
}

export interface SendMessageRequest {
  subject: string;
  message: string;
}
