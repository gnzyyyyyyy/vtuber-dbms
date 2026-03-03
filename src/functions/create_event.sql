CREATE OR REPLACE FUNCTION create_event(
    p_event_name VARCHAR,
    p_event_date DATE,
    p_location VARCHAR,
    p_description TEXT,
    p_organizer VARCHAR
)
RETURNS VOID AS $$
BEGIN
    INSERT INTO events (event_name, event_date, location, description, organizer)
    VALUES (p_event_name, p_event_date, p_location, p_description, p_organizer);

    RAISE NOTICE 'Event % created successfully.', p_event_name;
END;
$$ LANGUAGE plpgsql;
