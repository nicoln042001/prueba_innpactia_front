export interface Customer {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  address: string;
  created_at: Date;
  updated_at: Date;
}

export interface CreateCustomerRequest {
  first_name: string;
  last_name: string;
  email: string;
  phone: string;
  address: string;
}

export interface UpdateCustomerRequest extends Partial<CreateCustomerRequest> {
  id: number;
}

export interface CustomerListResponse {
  customers: Customer[];
  pagination: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
    hasNext: boolean;
    hasPrev: boolean;
  };
}

export interface CustomerCreateResponse {
  message: string;
  customer: Customer;
}

export interface CustomerResponse {
  customer: Customer;
}
