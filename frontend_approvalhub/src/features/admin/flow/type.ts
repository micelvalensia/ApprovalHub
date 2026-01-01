export interface ApprovalStep {
  id: number;
  flowId: number;
  stepOrder: number;
  stepName: string;
  approverType: "ROLE" | "USER" | "DEPARTMENT";
  approverId: number | null;
  approver?: {
    id: number;
    username: string;
    email: string;
  } | null;
  createdAt: string;
  updatedAt: string;
}

export interface Flow {
  id: number;
  name: string;
  description: string | null;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
  steps?: ApprovalStep[];
  _count?: {
    steps: number;
  };
  isNew?: boolean;
}

// For local state when creating new flow
export interface LocalFlow {
  id: string;
  name: string;
  description: string;
  status: "active" | "inactive";
  steps: LocalStep[];
  isNew?: boolean;
  apiId?: number;
  stepsCount?: number;
}

export interface LocalStep {
  id: string;
  stepName: string;
  approverType: "role" | "user" | "department";
  approver: string;
  order: number;
}
