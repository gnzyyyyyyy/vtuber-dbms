CREATE OR REPLACE FUNCTION delete_talent(p_talent_id INT)
RETURNS VOID AS $$
BEGIN
	IF NOT EXISTS (SELECT 1 FROM talents WHERE talent_id = p_talent_id) THEN
        RAISE EXCEPTION 'Talent with ID % does not exist.', p_talent_id;
    END IF;

	DELETE FROM talents WHERE talent_id = p_talent_id;

	RAISE NOTICE 'Talent ID % removed successfully', p_talent_id;
END;
$$ LANGUAGE plpgsql;

