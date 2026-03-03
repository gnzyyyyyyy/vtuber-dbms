CREATE OR REPLACE FUNCTION update_stream(
    p_stream_id INT,
    p_talent_id INT,
    p_title VARCHAR,
    p_stream_date DATE,
    p_duration INTERVAL,
    p_view_count INT,
    p_revenue NUMERIC(12,2),
    p_stream_type VARCHAR
)
RETURNS VOID
AS $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM streams WHERE stream_id = p_stream_id) THEN
        RAISE EXCEPTION 'Stream ID % not found.', p_stream_id;
    END IF;

    IF p_stream_type NOT IN ('solo', 'collab', 'event') THEN
        RAISE EXCEPTION 'Invalid stream type!';
    END IF;

    UPDATE streams
    SET
        talent_id = COALESCE(p_talent_id, talent_id),
        title = COALESCE(p_title, title),
        stream_date = COALESCE(p_stream_date, stream_date),
        duration = COALESCE(p_duration, duration),
        view_count = COALESCE(p_view_count, view_count),
        revenue = COALESCE(p_revenue, revenue),
        stream_type = COALESCE(p_stream_type, stream_type)
    WHERE stream_id = p_stream_id;

    RAISE NOTICE 'Stream ID % updated successfully.', p_stream_id;
END;
$$ LANGUAGE plpgsql;