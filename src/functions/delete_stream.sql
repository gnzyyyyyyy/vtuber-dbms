CREATE OR REPLACE FUNCTION delete_stream(p_stream_id INT)

RETURNS VOID AS $$
BEGIN
	IF NOT EXISTS (SELECT 1 FROM streams WHERE stream_id = p_stream_id) THEN
		RAISE EXCEPTION 'Unable to delete. Stream ID % not found.', p_stream_id;
	END IF;

	DELETE FROM streams WHERE stream_id = p_stream_id;

	RAISE NOTICE 'Stream ID % deleted successfully.', p_stream_id;
END;
$$ LANGUAGE plpgsql;