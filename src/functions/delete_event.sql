CREATE OR REPLACE FUNCTION delete_event(p_event_id INT)
RETURNS VOID AS $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM events WHERE event_id = p_event_id) THEN
        RAISE EXCEPTION 'Event with ID % does not exist.', p_event_id;
    END IF;

    DELETE FROM events WHERE event_id = p_event_id;

    RAISE NOTICE 'Event ID % deleted successfully.', p_event_id;
END;
$$ LANGUAGE plpgsql;