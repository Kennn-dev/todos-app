export const SELECT_TAGS = `SELECT g.id, g.name FROM tags g`;

export const FIND_ALL_TAGS = `${SELECT_TAGS} ORDER BY g.name`;

export const FIND_TAG_BY_ID = `${SELECT_TAGS} WHERE g.id = $1`;

export const FIND_TAG_BY_NAME = `${SELECT_TAGS} WHERE g.name = $1`;

export const FIND_TAGS_BY_TASK_ID = `
	${SELECT_TAGS}
	JOIN task_tags tt ON tt.tag_id = g.id
	WHERE tt.task_id = $1
	ORDER BY g.name
`;

export const INSERT_TAG = `
	INSERT INTO tags (id, name)
	VALUES ($1, $2)
	RETURNING id, name
`;

export const UPDATE_TAG = `
	UPDATE tags
	SET name = $2
	WHERE id = $1
	RETURNING id, name
`;

// Insert or rename by id. A name already used by another tag still raises
// a unique violation (23505) — check with FIND_TAG_BY_NAME first.
export const UPSERT_TAG = `
	INSERT INTO tags (id, name)
	VALUES ($1, $2)
	ON CONFLICT (id) DO UPDATE SET name = EXCLUDED.name
	RETURNING id, name
`;

export const DELETE_TAG = `DELETE FROM tags WHERE id = $1`;
