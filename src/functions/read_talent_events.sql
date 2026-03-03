CREATE OR REPLACE FUNCTION read_talent_events()
RETURNS TABLE (
    talent_id INT,
    event_id INT,
    attendance_date DATE,
    role VARCHAR
) 
AS $$
BEGIN
    RETURN QUERY
    SELECT talent_id, event_id, attendance_date, role
    FROM talent_event
    ORDER BY event_id, talent_id;
END;
$$ LANGUAGE plpgsql;