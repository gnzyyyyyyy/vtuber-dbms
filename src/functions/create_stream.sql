CREATE OR REPLACE FUNCTION create_stream(
    p_talent_id INT,
    p_title VARCHAR,
    p_stream_date DATE,
    p_duration INTERVAL,
    p_stream_type VARCHAR,
    p_view_count INT DEFAULT 0,
    p_revenue NUMERIC(12,2) DEFAULT 0.00
)
RETURNS VOID
AS $$
BEGIN
    IF p_stream_type NOT IN ('solo', 'collab', 'event') THEN
        RAISE EXCEPTION 'Invalid stream type!';
    END IF;

    INSERT INTO streams (
        talent_id,
        title,
        stream_date,
        duration,
        view_count,
        revenue,
        stream_type
    )
    VALUES (
        p_talent_id,
        p_title,
        p_stream_date,
        p_duration,
        p_view_count,
        p_revenue,
        p_stream_type
    );

    RAISE NOTICE 'Stream added successfully for talent ID %', p_talent_id;
END;
$$ LANGUAGE plpgsql