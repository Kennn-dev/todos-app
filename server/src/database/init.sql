CREATE TABLE IF NOT EXISTS tasks (
  id           UUID PRIMARY KEY,
  title        TEXT NOT NULL,
  content      TEXT,
  completed    BOOLEAN NOT NULL DEFAULT false,
  created_date TIMESTAMPTZ NOT NULL DEFAULT now(),
  end_date     TIMESTAMPTZ
);

CREATE TABLE IF NOT EXISTS tags (
  id   UUID PRIMARY KEY,
  name TEXT NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS task_tags (
  task_id UUID REFERENCES tasks(id) ON DELETE CASCADE,
  tag_id  UUID REFERENCES tags(id)  ON DELETE CASCADE,
  PRIMARY KEY (task_id, tag_id)
);
