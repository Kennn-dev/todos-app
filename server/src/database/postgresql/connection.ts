import pg from "pg";

export type Db = pg.Pool;

export class PostgresDb {
  private pg: Db;
  constructor(connectionString: string | undefined) {
    this.pg = new pg.Pool({ connectionString, max: 10 });
  }

  ping() {
    return this.pg.query("SELECT 1");
  }

  get(): Db {
    return this.pg;
  }

  // Throws if the database is unreachable, so the app fails fast at startup.
  async start() {
    await this.ping();
  }

  async close() {
    await this.pg.end();
  }
}
