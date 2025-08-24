export interface Device {
  id: number;
  customerId: number;
  brand: string;
  model: string;
  imei?: string | null;
  serialNumber: string;
  color: string;
  conditionDescription: string;
  password?: string | null;
  accessories?: string | null;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateDeviceRequest {
  customerId: number | null;
  brand: string;
  model: string;
  imei?: string | null;
  serialNumber: string;
  color: string;
  conditionDescription: string;
  password?: string | null;
  accessories?: string | null;
}

export interface UpdateDeviceRequest extends Partial<CreateDeviceRequest> {
  id: number;
}
