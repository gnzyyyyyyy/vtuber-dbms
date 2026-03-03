CREATE OR REPLACE FUNCTION read_streams(p_talent_id INT DEFAULT NULL)
RETURNS TABLE (
    stream_id INT,
    talent_id INT,
    title VARCHAR,
    stream_date DATE,
    duration INTERVAL,
    view_count INT,
    revenue NUMERIC,
    stream_type VARCHAR,
    talent_stage_name VARCHAR
) AS $$
BEGIN
    IF p_talent_id IS NULL THEN
        RETURN QUERY
        SELECT 
            s.stream_id,
            s.talent_id,
            s.title,
            s.stream_date,
            s.duration,
            s.view_count, 
            s.revenue,
            s.stream_type,
            t.talent_stage_name
        FROM streams s
        JOIN talents t ON s.talent_id = t.talent_id
        ORDER BY s.stream_date DESC;

    ELSE
        RETURN QUERY
        SELECT 
            s.stream_id,
            s.talent_id,
            s.title,
            s.stream_date,
            s.duration,
            s.view_count,
            s.revenue,
            s.stream_type,
            t.talent_stage_name
        FROM streams s
        JOIN talents t ON s.talent_id = t.talent_id   -- FIXED
        WHERE s.talent_id = p_talent_id
        ORDER BY s.stream_date DESC;
    END IF;
END;
$$ LANGUAGE plpgsql;