CREATE OR REPLACE FUNCTION update_event(
    p_event_id INT,
    p_event_name VARCHAR,
    p_event_date DATE,
    p_location VARCHAR,
    p_description TEXT,
    p_organizer VARCHAR
)
RETURNS VOID AS $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM events WHERE event_id = p_event_id) THEN
        RAISE EXCEPTION 'Event with ID % does not exist.', p_event_id;
    END IF;

    UPDATE events
    SET
        event_name = COALESCE(p_event_name, event_name),
        event_date = COALESCE(p_event_date, event_date),
        location = COALESCE(p_location, location),
        description = COALESCE(p_description, description),
        organizer = COALESCE(p_organizer, organizer)
    WHERE event_id = p_event_id;

    RAISE NOTICE 'Event ID % updated successfully.', p_event_id;
END;
$$ LANGUAGE plpgsql;