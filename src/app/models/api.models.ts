// Base interfaces matching the .NET API models

export interface Dispatch {
  id: string;
  dispatchDate: Date;
  destination?: string;
  driverName?: string;
  dispatchItems?: DispatchItem[];
}

export interface DispatchItem {
  id: string;
  dispatchId: string;
  productId: string;
  quantity: number;
  dispatch?: Dispatch;
  product?: Product;
}

export interface Product {
  id: string;
  sku?: string;
  name?: string;
  quantity: number;
  locationCode?: string;
  receivedDate: string; // Changed to string to match API expectation (ISO date string)
  receivings?: Receiving[];
}

export interface Receiving {
  id: string;
  productId: string;
  quantityReceived: number;
  receivedDate: Date;
  receivedBy?: string;
  product?: Product;
}

export interface WarehouseLocation {
  id: string;
  zone?: string;
  shelf?: string;
  bin?: string;
  fullCode?: string;
}

// Authentication models
export interface RegisterRequest {
  email: string;
  password: string;
}

export interface LoginRequest {
  email: string;
  password: string;
  twoFactorCode?: string;
  twoFactorRecoveryCode?: string;
}

export interface AccessTokenResponse {
  tokenType?: string;
  accessToken: string;
  expiresIn: number;
  refreshToken: string;
}

export interface RefreshRequest {
  refreshToken: string;
}

export interface ForgotPasswordRequest {
  email: string;
}

export interface ResetPasswordRequest {
  email: string;
  resetCode: string;
  newPassword: string;
}

export interface InfoRequest {
  newEmail?: string;
  newPassword?: string;
  oldPassword?: string;
}

export interface InfoResponse {
  email: string;
  isEmailConfirmed: boolean;
}

export interface TwoFactorRequest {
  enable?: boolean;
  twoFactorCode?: string;
  resetSharedKey: boolean;
  resetRecoveryCodes: boolean;
  forgetMachine: boolean;
}

export interface TwoFactorResponse {
  sharedKey: string;
  recoveryCodesLeft: number;
  recoveryCodes?: string[];
  isTwoFactorEnabled: boolean;
  isMachineRemembered: boolean;
}

// DTOs for creating/updating entities
export interface CreateDispatchDto {
  dispatchDate: Date;
  destination?: string;
  driverName?: string;
  dispatchItems?: CreateDispatchItemDto[];
}

export interface UpdateDispatchDto {
  dispatchDate?: Date;
  destination?: string;
  driverName?: string;
}

export interface CreateDispatchItemDto {
  dispatchId: string;
  productId: string;
  quantity: number;
}

export interface UpdateDispatchItemDto {
  dispatchId?: string;
  productId?: string;
  quantity?: number;
}

export interface CreateProductDto {
  sku?: string;
  name?: string;
  quantity: number;
  locationCode?: string;
  receivedDate: string; // Changed to string to match API expectation (ISO date string)
}

export interface UpdateProductDto {
  sku?: string;
  name?: string;
  quantity?: number;
  locationCode?: string;
  receivedDate?: Date;
}

export interface CreateReceivingDto {
  productId: string;
  quantityReceived: number;
  receivedDate: Date;
  receivedBy?: string;
}

export interface UpdateReceivingDto {
  productId?: string;
  quantityReceived?: number;
  receivedDate?: Date;
  receivedBy?: string;
}

export interface CreateWarehouseLocationDto {
  zone?: string;
  shelf?: string;
  bin?: string;
}

export interface UpdateWarehouseLocationDto {
  zone?: string;
  shelf?: string;
  bin?: string;
}