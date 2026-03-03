CREATE OR REPLACE FUNCTION delete_talent_event(
    p_talent_id INT,
    p_event_id INT
)
RETURNS VOID AS $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM talent_event WHERE talent_id = p_talent_id AND event_id = p_event_id) THEN
        RAISE EXCEPTION 'No record found for Talent ID % in Event ID %.', p_talent_id, p_event_id;
    END IF;

    DELETE FROM talent_event
    WHERE talent_id = p_talent_id AND event_id = p_event_id;

    RAISE NOTICE 'Talent ID % removed from Event ID % successfully.', p_talent_id, p_event_id;
END;
$$ LANGUAGE plpgsql;
