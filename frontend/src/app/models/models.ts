export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  errors?: string[];
  timestamp: string;
}

export interface State {
  id: number;
  name: string;
}

export interface District {
  id: number;
  name: string;
  stateId: number;
  stateName: string;
}

export interface Mandal {
  id: number;
  name: string;
  districtId: number;
  districtName: string;
}

export interface Village {
  id: number;
  name: string;
  mandalId: number;
  mandalName: string;
}

export interface Student {
  id: number;
  sahoId: string;
  name: string;
  gender: string;
  age: number;
  dateOfBirth: string;
  studentClass: string;
  aadhaar: string;
  phoneNumber: string;
  orphanStatus: OrphanStatus;
  guardianName: string;
  whoDied: string;
  caste: string;
  photoUrl: string;
  villageId: number;
  villageName: string;
  mandalId: number;
  mandalName: string;
  districtId: number;
  districtName: string;
  stateId: number;
  stateName: string;
  sponsorId: number;
  sponsorName: string;
}

export enum OrphanStatus {
  ORPHAN = 'ORPHAN',
  SEMI_ORPHAN = 'SEMI_ORPHAN',
  NON_ORPHAN = 'NON_ORPHAN'
}

export interface SponsorVolunteer {
  id: number;
  name: string;
  role: RoleType;
  location: string;
  donatedAmount: number;
  membersSponsored: number;
  status: StatusType;
}

export enum RoleType {
  SPONSOR = 'SPONSOR',
  VOLUNTEER = 'VOLUNTEER'
}

export enum StatusType {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE'
}

export interface PageData<T> {
  content: T[];
  totalElements: number;
  totalPages: number;
  size: number;
  number: number;
}
