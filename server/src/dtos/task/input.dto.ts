export interface TaskInput {
  title: string;
  content: string | null;
  tagNames: string[];
  createdDate: Date | null;
  endDate: Date | null;
}
