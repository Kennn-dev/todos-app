export interface TaskBodyDto {
  title: string;
  content?: string | null;
  tags?: { id?: string; name: string }[];
  createdDate: string | null;
  endDate: string | null;
}
