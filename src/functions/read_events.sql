CREATE OR REPLACE FUNCTION read_events()
RETURNS TABLE (
    event_id INT,
    event_name VARCHAR,
    event_date DATE,
    location VARCHAR,
    description TEXT,
    organizer VARCHAR
) 
AS $$
BEGIN
    RETURN QUERY
    SELECT
        e.event_id,
        e.event_name,
        e.event_date,
        e.location,
        e.description,
        e.organizer
    FROM events e
    ORDER BY e.event_date DESC;
END;
$$ LANGUAGE plpgsql;