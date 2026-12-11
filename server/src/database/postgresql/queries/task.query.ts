export const SELECT_TASKS = `
	SELECT t.*,
				 COALESCE(
					 json_agg(json_build_object('id', g.id, 'name', g.name) ORDER BY g.name)
						 FILTER (WHERE g.id IS NOT NULL),
					 '[]'
				 ) AS tags
	FROM tasks t
	LEFT JOIN task_tags tt ON tt.task_id = t.id
	LEFT JOIN tags g ON g.id = tt.tag_id
`;

export const FIND_ALL_TASKS = `
	${SELECT_TASKS}
	WHERE ($1::text IS NULL OR t.title ILIKE '%' || $1 || '%')
		AND ($2::boolean IS NULL OR t.completed = $2)
		AND ($3::timestamptz IS NULL OR t.created_date >= $3)
		AND ($4::timestamptz IS NULL OR t.end_date IS NULL OR t.end_date <= $4)
	GROUP BY t.id
	ORDER BY t.created_date DESC, t.id
`;

export const FIND_TASK_BY_ID = `${SELECT_TASKS} WHERE t.id = $1 GROUP BY t.id`;

export const INSERT_TASK = `
	INSERT INTO tasks (id, title, content, completed, created_date, end_date)
	VALUES ($1, $2, $3, $4, COALESCE($5, now()), $6)
	RETURNING *
`;

export const UPDATE_TASK = `
	UPDATE tasks
	SET title = $2, content = $3, completed = $4,
			created_date = COALESCE($5, created_date), end_date = $6
	WHERE id = $1
	RETURNING *
`;

export const DELETE_TASK = `DELETE FROM tasks WHERE id = $1`;

export const DELETE_TASK_TAGS = `DELETE FROM task_tags WHERE task_id = $1`;

// Insert tags by (id, name). A name that already exists keeps its stored id;
// the no-op DO UPDATE makes RETURNING include those existing rows too.
// Names must be unique within one call.
export const UPSERT_TAGS = `
	INSERT INTO tags (id, name)
	SELECT * FROM unnest($1::uuid[], $2::text[])
	ON CONFLICT (name) DO UPDATE SET name = EXCLUDED.name
	RETURNING id, name
`;

export const INSERT_TASK_TAGS = `
	INSERT INTO task_tags (task_id, tag_id)
	SELECT $1, unnest($2::uuid[])
`;
