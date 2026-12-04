import { isAfter, isBefore, isEqual } from "date-fns";
import type Task from "./Task.model";

export interface ISearchQuery {
  keyword: string;
  completed?: boolean;
  from?: Date;
  to?: Date;
}

export const EMPTY_SEARCH_QUERY: ISearchQuery = {
  keyword: "",
  completed: undefined,
  from: undefined,
  to: undefined,
};

export default class SearchQuery {
  readonly query: ISearchQuery;

  private constructor(q: Partial<ISearchQuery>) {
    this.query = {
      keyword: q.keyword ?? "",
      completed: q.completed ?? undefined,
      from: q.from ?? undefined,
      to: q.to ?? undefined,
    };
  }

  static create(query: Partial<ISearchQuery> = {}): SearchQuery {
    return new SearchQuery(query);
  }

  private matchKeyWord(title?: string | null) {
    const kw = this.query.keyword.trim().toLowerCase();
    return !kw || !!title?.toLowerCase().includes(kw);
  }

  private matchCompletedFlag(completed?: boolean) {
    return (
      this.query.completed === undefined || completed === this.query.completed
    );
  }

  private matchFromDate(date?: number | null) {
    return (
      date === undefined ||
      date === null ||
      !this.query.from ||
      isBefore(this.query.from, new Date(date)) ||
      isEqual(this.query.from, new Date(date))
    );
  }

  private matchToDate(date?: number | null) {
    return (
      date === undefined ||
      date === null ||
      !this.query.to ||
      isAfter(this.query.to, new Date(date)) ||
      isEqual(this.query.to, new Date(date))
    );
  }

  isMatch(task: Task) {
    const { title, completed, createdDate, endDate } = task.get();
    return (
      this.matchKeyWord(title) &&
      this.matchCompletedFlag(completed) &&
      this.matchFromDate(createdDate) &&
      this.matchToDate(endDate)
    );
  }
}
