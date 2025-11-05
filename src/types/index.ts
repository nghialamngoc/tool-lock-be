import { Request } from "express";

export interface IUser {
  _id: string;
  email: string;
  password: string;
  name: string;
  deviceId?: string;
  deviceInfo?: string;
  lastLogin?: Date;
  createdAt: Date;
}

export interface AuthRequest extends Request {
  user?: {
    userId: string;
    email: string;
  };
}

export interface LoginRequest {
  username: string;
  password: string;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: string;
}
