import axios from "axios";
import {
  generateRandomEmail,
  generateRandomVietnameseName,
  generateRandomVietnamesePhone,
  getHeaderConfig,
} from "../utils/common";
import { BookingData, BookingRequestBody } from "../types/booking";
import { PROPERTY_CODES } from "../config/room";

export const createBooking = async ({
  selectedRoom,
  departureDate,
  arrivalDate,
  distributionChannelId,
  propertyId,
  villaOwnerId,
  tokens,
  guests = [],
  noPayment,
}: BookingRequestBody): Promise<boolean> => {
  console.log("Đang book phòng...");

  const randomPhoneNumber = generateRandomVietnamesePhone();
  const randomFirstName = generateRandomVietnameseName();
  const randomLastName = generateRandomVietnameseName();
  const randomEmail = generateRandomEmail();

  const body: BookingData = {
    distributionChannel: distributionChannelId,
    propertyCode: PROPERTY_CODES[propertyId],
    reservations: [
      {
        isSpecialRequestSpecified: true,
        isProfilesSpecified: true,
        roomOccupancy: {
          numberOfChild: 0,
          numberOfInfant: 0,
          numberOfAdult: guests.length > 0 ? guests.length : 1,
        },
        specialRequests: [
          {
            requestContent: "",
            requestType: "GuestInstruction",
          },
          {
            requestType: "BookerInstruction",
            requestContent: "",
          },
        ],
        totalAmount: {
          currencyCode: "đ",
          amount: selectedRoom?.totalAmount?.amount?.amount ?? 0,
        },
        profiles: [
          {
            phoneCode: "+84",
            phoneNumber: `+84${randomPhoneNumber}`,
            profileType: "Booker",
            profileRefID: "00000000-0000-0000-0000-000000000000",
            nationality: "VN",
            gender: "other",
            referenceIds: [
              {
                value: "84",
                name: "phoneCode",
              },
              {
                name: "phoneNumber",
                value: randomPhoneNumber,
              },
            ],
            identityId: "00000000-0000-0000-0000-000000000000",
            firstName: randomFirstName,
            email: randomEmail,
            lastName: randomLastName,
          },
          ...(guests.length > 0
            ? guests.map((guest) => {
                const nameParts = guest.name.trim().split(" ");
                const lastName = nameParts[0] || randomLastName;
                const firstName =
                  nameParts.slice(1).join(" ") || randomFirstName;
                const phone = guest.phone || randomPhoneNumber;
                const email = guest.email || randomEmail;

                return {
                  phoneNumber: `+84${phone}`,
                  firstName: firstName,
                  nationality: "VN",
                  lastName: lastName,
                  email: email,
                  profileType: "Guest",
                  phoneCode: "+84",
                  referenceIds: [
                    {
                      value: "84",
                      name: "phoneCode",
                    },
                    {
                      name: "phoneNumber",
                      value: phone,
                    },
                  ],
                };
              })
            : [
                {
                  phoneNumber: `+84${randomPhoneNumber}`,
                  firstName: randomFirstName,
                  nationality: "VN",
                  lastName: randomLastName,
                  email: randomEmail,
                  profileType: "Guest",
                  phoneCode: "+84",
                  referenceIds: [
                    {
                      value: "84",
                      name: "phoneCode",
                    },
                    {
                      name: "phoneNumber",
                      value: randomPhoneNumber,
                    },
                  ],
                },
              ]),
        ],
        roomRates: [
          {
            allotmentId: selectedRoom?.allotments?.[0]?.allotmentId ?? "",
            roomTypeCode: selectedRoom?.roomType?.roomTypeCode ?? "",
            roomTypeRefID: selectedRoom?.roomType?.roomTypeID ?? "",
            stayDate: `${arrivalDate}T00:00:00.0000000`,
            ratePlanRefID: selectedRoom?.ratePlan?.ratePlanId ?? "",
            ratePlanCode: selectedRoom?.ratePlan?.rateCode ?? "",
            roomTypeName: selectedRoom?.roomType?.roomTypeName ?? "",
          },
        ],
        isRoomRatesSpecified: true,
        isPackagesSpecified: false,
        packages: [],
      },
    ],
    arrivalDate: `${arrivalDate}T00:00:00Z`,
    departureDate: `${departureDate}T00:00:00Z`,
    benefitTypeString: "point",
    villaInfo: {
      villaOwnerId: villaOwnerId,
      point: selectedRoom?.totalPoint!,
      userEmail: randomEmail,
      remarks: "",
      stayNight: 1,
      userId: "00000000-0000-0000-0000-000000000000",
    },
    propertyId: propertyId,
  };

  try {
    const result: any = await axios.post(process.env.BOOKING_API_URL!, body, {
      headers: getHeaderConfig(tokens),
    });

    if (!result.data.isSuccess) {
      return result.data;
    }

    const itineraryNumber =
      result?.data?.data?.reservations?.[0]?.itineraryNumber;

    console.log("itineraryNumber", itineraryNumber);

    if (itineraryNumber && !noPayment) {
      console.log("Thanh toán...");
      const paymentResult = await axios.post(
        process.env.PAYMENT_API_URL!,
        {
          userId: "00000000-0000-0000-0000-000000000000",
          villaOwnerId: villaOwnerId,
          userEmail: randomEmail,
          point: selectedRoom.totalPoint,
          paymentGateway: "villaPoint",
          itineraryNumber: itineraryNumber,
          remarks: "",
          stayNight: 1,
        },
        {
          headers: getHeaderConfig(tokens),
        }
      );

      return paymentResult.data;
    }

    return result.data;
  } catch (error: any) {
    console.error("Booking error:", error.message);
    throw error;
  }
};
