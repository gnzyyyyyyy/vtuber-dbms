CREATE OR REPLACE FUNCTION create_talent_event(
    p_talent_id INT,
    p_event_id INT,
    p_attendance_date DATE,
    p_role VARCHAR
)
RETURNS VOID AS $$
BEGIN
    -- Check if talent exists
    IF NOT EXISTS (SELECT 1 FROM talents WHERE talent_id = p_talent_id) THEN
        RAISE EXCEPTION 'Talent with ID % does not exist.', p_talent_id;
    END IF;

    -- Check if event exists
    IF NOT EXISTS (SELECT 1 FROM events WHERE event_id = p_event_id) THEN
        RAISE EXCEPTION 'Event with ID % does not exist.', p_event_id;
    END IF;

    -- Prevent duplicates
    IF EXISTS (SELECT 1 FROM talent_event WHERE talent_id = p_talent_id AND event_id = p_event_id) THEN
        RAISE EXCEPTION 'This talent is already assigned to the event.';
    END IF;

    INSERT INTO talent_event (talent_id, event_id, attendance_date, role)
    VALUES (p_talent_id, p_event_id, p_attendance_date, p_role);

    RAISE NOTICE 'Talent ID % added to Event ID % successfully.', p_talent_id, p_event_id;
END;
$$ LANGUAGE plpgsql;