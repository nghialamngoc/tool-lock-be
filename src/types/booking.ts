import { RoomAvailabilityRate } from "./room";

export interface ReferenceId {
  value?: string;
  name: string;
}

export interface Profile {
  referenceIds: ReferenceId[];
  profileType: string; // e.g., "Booker" or "Guest"
  email: string;
  profileRefID?: string; // UUID
  phoneNumber: string;
  phoneCode: string;
  gender?: string; // Optional, present in Booker
  identityId?: string; // Optional
  nationality: string;
  firstName?: string; // Optional, present in Guest
  lastName?: string; // Optional, present in Guest
}

export interface RoomOccupancy {
  numberOfChild: number;
  numberOfInfant: number;
  numberOfAdult: number;
}

export interface RoomRate {
  roomTypeRefID: string; // UUID
  allotmentId: string; // UUID
  roomTypeCode: string;
  roomTypeName: string;
  stayDate: string; // ISO date
  ratePlanCode: string;
  ratePlanRefID: string; // UUID
}

export interface SpecialRequest {
  requestContent: string;
  requestType: string; // e.g., "GuestInstruction" or "BookerInstruction"
}

export interface TotalAmount {
  currencyCode: string;
  amount: number;
}

export interface Reservation {
  profiles: Profile[];
  roomOccupancy: RoomOccupancy;
  isPackagesSpecified: boolean;
  packages: any[]; // Empty array in data, can be typed further if needed
  roomRates: RoomRate[];
  specialRequests: SpecialRequest[];
  totalAmount: TotalAmount;
  isRoomRatesSpecified: boolean;
  isSpecialRequestSpecified: boolean;
  isProfilesSpecified: boolean;
}

export interface BookingVillaInfo {
  villaOwnerId: string;
  point: number;
  userEmail: string;
  remarks: string;
  stayNight: number;
  userId: string;
}

export interface BookingData {
  propertyCode: string;
  arrivalDate: string; // ISO date with Z
  distributionChannel: string; // UUID-like
  benefitTypeString: string;
  departureDate: string; // ISO date with Z
  propertyId: string; // UUID
  reservations: Reservation[];
  villaInfo: BookingVillaInfo;
}

export interface GuestInfo {
  id: string;
  name: string;
  email: string;
  phone: string;
}

export interface BookingRequestBody {
  selectedRoom: RoomAvailabilityRate;
  distributionChannelId: string;
  propertyId: string;
  arrivalDate: string;
  departureDate: string;
  villaOwnerId: string;
  tokens: Record<string, string>;
  guests?: GuestInfo[];
  noPayment?: boolean;
}
