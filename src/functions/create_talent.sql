CREATE OR REPLACE FUNCTION create_talent(
	p_talent_real_name VARCHAR,
	p_talent_stage_name VARCHAR,
	p_generation VARCHAR,
	p_debut_date DATE,
	p_status VARCHAR DEFAULT 'Active',
	p_manager_id INT DEFAULT NULL,
	p_youtube_channel VARCHAR DEFAULT NULL
)
RETURNS VOID AS $$
BEGIN
	IF p_status NOT IN ('Active', 'Hiatus', 'Alumni') THEN
		RAISE EXCEPTION 'Invalid status!';
	END IF;

	INSERT INTO talents (
		talent_real_name,
        talent_stage_name,
        generation,
        debut_date,
        status,
        manager_id,
        youtube_channel
	)
	VALUES (
        p_talent_real_name,
        p_talent_stage_name,
        p_generation,
        p_debut_date,
        p_status,
        p_manager_id,
        p_youtube_channel
    );

	RAISE NOTICE 'Talent % (% generation) added successfully.', p_talent_stage_name, p_generation;
END;
$$ LANGUAGE plpgsql;