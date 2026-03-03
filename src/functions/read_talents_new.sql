CREATE OR REPLACE FUNCTION read_talents()
RETURNS TABLE (
    talent_id INT,
    talent_real_name VARCHAR,
    talent_stage_name VARCHAR,
    generation VARCHAR,
    debut_date DATE,
    status VARCHAR,
    manager_id INT,
    youtube_channel VARCHAR
)
AS $$
BEGIN
    RETURN QUERY
    SELECT
        t.talent_id,
        t.talent_real_name,
        t.talent_stage_name,
        t.generation,
        t.debut_date,
        t.status,
        t.manager_id,
        t.youtube_channel::VARCHAR   -- FIX HERE
    FROM talents t
    LEFT JOIN manager_staffs m ON m.manager_id = t.manager_id
    ORDER BY t.debut_date;
END;
$$ LANGUAGE plpgsql;
