export interface ISubmission {
  links: string[]; // for now GitHub links
  submittedAt: Date;
  isLate: boolean;
}

export interface ITask {
  _id?: string;
  title: string;
  description?: string;
  assignedTo: string; // user id
  assignedBy: string; // user id (boss)
  startDate: Date;
  endDate: Date;
  links?: string[]; // optional initial resources
  submissions?: ISubmission[];
  lateCount?: number;
  createdAt?: Date;
  updatedAt?: Date;
}
