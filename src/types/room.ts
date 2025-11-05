export interface Amount {
  amount?: number;
  currencyCode?: string;
}

export interface TotalAmount {
  amount?: Amount;
}

export interface Thumbnail {
  id?: string;
  url?: string;
  order?: number;
  type?: string;
}

export interface Extend {
  id?: string;
  name?: string;
  code?: string;
  description?: string;
  type?: string;
  icon?: string;
}

export interface RoomType {
  roomTypeID?: string;
  roomTypeCode?: string;
  roomTypeName?: string;
  shortDescription?: string;
  description?: string;
  maxOccupancy?: number;
  maxAdult?: number;
  maxChild?: number;
  thumbnails?: Thumbnail[];
  extends?: Extend[];
  roomSize?: number;
  isVilla?: boolean;
  numberOfBedRooms?: number;
}

export interface CancelPolicyDetail {
  id?: string;
  amount?: number;
  type?: string; // e.g., "Percent"
  daysBeforeArrival?: number;
  daysAfterBooking?: number;
  weekdays?: string;
  from?: string; // ISO date
  to?: string; // ISO date
  weekdaysChecksum?: number;
  order?: number;
}

// Interface cho CancelPolicy
export interface CancelPolicy {
  id?: string;
  code?: string;
  description?: string;
  isRefundable?: boolean;
  propertyId?: string;
  detail?: CancelPolicyDetail[];
  prioritySequence?: number;
}

// Interface cho GuaranteeDetail
export interface GuaranteeDetail {
  id?: string;
  type?: string; // e.g., "Deposit"
  value?: number;
  depositType?: string; // e.g., "Flat"
  depositAmount?: number;
  daysBeforeArrival?: number;
  daysAfterBooking?: number;
  weekdays?: string;
  weekdaysEnum?: string[]; // e.g., ["Sunday", "Monday", ...]
  from?: string; // ISO date
  to?: string; // ISO date
  weekdaysChecksum?: number;
  order?: number;
  parentId?: string;
  createdAt?: string; // ISO date
  updatedAt?: string; // ISO date;
}

interface GuaranteePolicy {
  id?: string;
  code?: string;
  description?: string;
  propertyId?: string;
  createdAt?: string; // ISO date
  updatedAt?: string; // ISO date
  detail?: GuaranteeDetail[];
}

export interface Market {
  id?: string;
  orgId?: string;
  code?: string;
  name?: string;
  description?: string;
  status?: number;
}

interface Source {
  id?: string;
  orgId?: string;
  code?: string;
  name?: string;
  description?: string;
  status?: number;
}

export interface RatePlanBase {
  id?: string;
  ratePlanId?: string;
  ratePlanCategoryId?: string;
  marketId?: string;
  sourceId?: string;
  rateCode?: string;
  name?: string;
  description?: string;
  shortDescription?: string;
  beginSellDate?: string; // ISO date
  endSellDate?: string; // ISO date
  maxOcc?: number;
  minOcc?: number;
  minLos?: number;
  maxLos?: number;
  minAdvanceBooking?: number;
  maxAdvanceBooking?: number;
  isTiered?: boolean;
  isBar?: boolean;
  status?: boolean;
  ratePlanGroupId?: string;
  propertyId?: string;
  orgId?: string;
  exchangeTypeId?: string;
  transactionCodeId?: string;
  pkgTransactionCodeId?: string;
  taxIncluded?: boolean;
  isPublic?: boolean;
  inheritType?: number;
  baseRateModifyUnitType?: number;
  baseRateModifyRoundingType?: number;
  baseRateModifyRoundingTo?: number;
  currency?: string;
  cancelPolicyId?: string;
  childPolicyId?: string;
  guaranteePolicyId?: string;
  amendmentPolicyId?: string;
  depositPolicyId?: string;
  otherPolicyId?: string;
  parentId?: string;
  isDailyRate?: boolean;
  isAdvDailyRate?: boolean;
  isAdvDailyBaseRate?: boolean;
  keepInheritedExtra?: boolean;
  dayUse?: boolean;
  allowZeroRate?: boolean;
  createdAt?: string; // ISO date
  updatedAt?: string; // ISO date
  tags?: string[];
}

export interface RatePlan extends RatePlanBase {
  cancelPolicy?: CancelPolicy;
  guaranteePolicy?: GuaranteePolicy;
  market?: Market;
  source?: Source;
}

export interface PackageDetail {
  id?: string;
  packageId?: string;
  propertyId?: string;
  startDate?: string; // ISO date
  endDate?: string; // ISO date
  startTime?: string; // ISO date
  endTime?: string; // ISO date
  dowMon?: boolean;
  dowTue?: boolean;
  dowWed?: boolean;
  dowThu?: boolean;
  dowFri?: boolean;
  dowSat?: boolean;
  dowSun?: boolean;
  priceAdult?: number;
  priceChild?: number;
  priceInfant?: number;
  createdAt?: string; // ISO date
  updatedAt?: string; // ISO date
}

export interface Package {
  id?: string;
  propertyId?: string;
  packageGroupId?: string;
  transactionCodeId?: string;
  transactionCode?: string;
  code?: string;
  name?: string;
  description?: string;
  seq?: number;
  beginSellDate?: string; // ISO date
  endSellDate?: string; // ISO date
  status?: boolean;
  attribute?: string;
  calculationRule?: string; // e.g., "PER_ADULT"
  postingRhythm?: string; // e.g., "POST_EVERY_NIGHT"
  minAdvBooking?: number;
  currency?: string;
  packageType?: string; // e.g., "INCLUDE"
  isBreakfast?: boolean;
  isLunch?: boolean;
  isDinner?: boolean;
  createdAt?: string; // ISO date
  updatedAt?: string; // ISO date
  detail?: PackageDetail[];
  amountPerStayingDate?: number;
  amount?: number;
  quantityPerStayingDate?: number;
  packageSource?: string;
}

export interface Allotment {
  id?: string;
  allotmentId?: string;
  code?: string;
  name?: string;
  quantity?: number;
  dcId?: string;
}

export interface RoomAvailabilityRate {
  ratePlan?: RatePlan;
  roomType?: RoomType;
  ratePlanId?: string;
  roomTypeId?: string;
  totalAmount?: TotalAmount;
  averageAmount?: Amount;
  totalTaxAmount?: Amount;
  totalPoint?: number;
  averagePoint?: number;
  quantity?: number;
  packages?: Package[];
  allotments?: Allotment[];
}

// Interface cho MultipleRoomRate
interface MultipleRoomRate {
  roomIndex?: number;
  roomAvailabilityRates?: RoomAvailabilityRate[];
}

export interface HotelAvailabilityData {
  arrivalDate?: string; // ISO date
  departureDate?: string; // ISO date
  multipleRoomRates?: MultipleRoomRate[];
  distributionChannelId?: string;
  usedRoomNights?: number;
  totalRoomNights?: number;
}

export interface InitialRooms {
  distributionChannelId: string;
  propertyId: string;
  rooms: RoomAvailabilityRate[];
}
