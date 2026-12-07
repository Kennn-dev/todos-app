export interface TaskBodyDto {
  title: string;
  content?: string | null;
  tags?: { id?: string; name: string }[];
  createdDate?: number | null;
  endDate?: number | null;
}
