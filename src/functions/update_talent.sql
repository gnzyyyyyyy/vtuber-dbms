CREATE OR REPLACE FUNCTION update_talent(
	p_talent_id INT,
    p_talent_real_name VARCHAR,
    p_talent_stage_name VARCHAR,
    p_generation VARCHAR,
    p_debut_date DATE,
    p_status VARCHAR,
    p_manager_id INT,
    p_youtube_channel VARCHAR
)
RETURNS VOID AS $$
BEGIN
	-- Check exist
	IF NOT EXISTS (SELECT 1 FROM talents WHERE talent_id = p_talent_id) THEN
        RAISE EXCEPTION 'Talent with ID % does not exist.', p_talent_id;
    END IF;

	-- Status validation
	IF p_status NOT IN ('Active', 'Hiatus', 'Alumni') THEN
        RAISE EXCEPTION 'Invalid status!';
    END IF;

	UPDATE talents
    SET
        talent_real_name = COALESCE(p_talent_real_name, talent_real_name),
        talent_stage_name = COALESCE(p_talent_stage_name, talent_stage_name),
        generation = COALESCE(p_generation, generation),
        debut_date = COALESCE(p_debut_date, debut_date),
        status = COALESCE(p_status, status),
        manager_id = COALESCE(p_manager_id, manager_id),
        youtube_channel = COALESCE(p_youtube_channel, youtube_channel)
    WHERE talent_id = p_talent_id;

	RAISE NOTICE 'Talent ID % updated successfully', p_talent_id;
END;
$$ LANGUAGE plpgsql;

