import * as crypto from "crypto";

export function generateRandomDeviceId(): string {
  return crypto.randomBytes(32).toString("hex");
}

export function generateRandomVietnamesePhone() {
  const prefixes = ["03", "05", "07", "08", "09"];
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  let remainingDigits = "";
  for (let i = 0; i < 8; i++) {
    remainingDigits += Math.floor(Math.random() * 10);
  }
  return prefix + remainingDigits;
}

export function generateRandomVietnameseName() {
  const names = [
    // Họ phổ biến (10)
    "Lê",
    "Trần",
    "Nguyễn",
    "Phạm",
    "Hoàng",
    "Huỳnh",
    "Phan",
    "Vũ",
    "Đặng",
    "Bùi",
    "Lâm",
    "Bùi",
    // Tên phổ biến (10)
    "Minh",
    "Lan",
    "Hùng",
    "Anh",
    "Bình",
    "Thảo",
    "Nam",
    "Mai",
    "Ngọc",
    "Hà",
    "Nghĩa",
    "Huyền",
    "Chiến",
    "Phùng",
    "Trí",
  ];

  const randomIndex = Math.floor(Math.random() * names.length);
  return names[randomIndex];
}

export function generateRandomEmail() {
  const names = [
    // Họ và tên phổ biến (tái sử dụng từ hàm trước, khoảng 20)
    "Le Minh",
    "Tran Lan",
    "Nguyen Hung",
    "Pham Anh",
    "Hoang Binh",
    "Huynh Thao",
    "Phan Nam",
    "Vu Mai",
    "Dang Ngoc",
    "Bui Ha",
    "Ly Duc",
    "Do Lan",
    "Ho Minh",
    "Vo Anh",
    "Trinh Binh",
    "Đinh Thao",
    "Lam Nam",
    "Kieu Mai",
    "To Ngoc",
    "Bui Ha",
    "Lam Ngoc",
    "Nghia Huyen",
    "Ngoc Phung",
    "Lam Phung",
    "Pham Huyen",
  ];

  const domains = ["gmail.com", "yahoo.com", "hotmail.com", "outlook.com"];

  const randomName = names[Math.floor(Math.random() * names.length)];
  const randomDomain = domains[Math.floor(Math.random() * domains.length)];

  // Tạo username: họ + tên + số random (nếu cần ngắn hơn, bỏ số)
  const randomNum = Math.floor(Math.random() * 1000);
  const username = randomName.toLowerCase().replace(/\s+/g, "") + randomNum;

  return `${username}@${randomDomain}`;
}

export const getHeaderConfig = (tokens: Record<string, string>) => {
  return {
    "Vin3S-Authorization":
      `https://vin3s.au.auth0.com/api/v2 bearer ` + tokens.vin3sToken,
    Authorization: `bearer ${tokens.accessToken}`,
  };
};
