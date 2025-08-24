export interface Repair {
  id: number;
  device_id: number;
  customer_id: number;
  issue_description: string;
  diagnosis?: string;
  repair_notes?: string;
  parts_used?: string;
  labor_cost: number;
  parts_cost: number;
  total_cost: number;
  status: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  priority: 'low' | 'medium' | 'high' | 'urgent';
  estimated_completion_date?: Date;
  completed_date?: Date;
  technician_id?: number;
  created_at: Date;
  updated_at: Date;
}

export interface CreateRepairRequest {
  device_id: number;
  customer_id: number;
  issue_description: string;
  diagnosis?: string;
  repair_notes?: string;
  parts_used?: string;
  labor_cost?: number;
  parts_cost?: number;
  priority?: 'low' | 'medium' | 'high' | 'urgent';
  estimated_completion_date?: Date;
  technician_id?: number;
}

export interface UpdateRepairRequest extends Partial<CreateRepairRequest> {
  id: number;
  status?: 'pending' | 'in_progress' | 'completed' | 'cancelled';
  completed_date?: Date;
}

export interface PaginationInfo {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}

export interface RepairWithDetails extends Repair {
  first_name: string;
  last_name: string;
  phone: string;
  brand: string;
  model: string;
  imei: string;
  technician_name: string;
}

export interface RepairsResponse {
  repairs: RepairWithDetails[];
  pagination: PaginationInfo;
}
