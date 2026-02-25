export type LogisticsStatus =
  | "production"
  | "quality-check"
  | "shipping"
  | "customs"
  | "warehouse"
  | "dispatched"
  | "delivered";

export interface LogisticsEntity {
  stepId: string;
  label: string;
  status: LogisticsStatus;
  location: string;
  leadTimeDays: number;
  description: string;
  completedAt?: string;
}

export interface SupplyChainStep {
  id: number;
  title: string;
  location: string;
  description: string;
  duration: string;
  icon: string;
}
