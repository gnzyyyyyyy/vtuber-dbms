CREATE OR REPLACE FUNCTION update_talent_event(
    p_talent_id INT,
    p_event_id INT,
    p_attendance_date DATE,
    p_role VARCHAR
)
RETURNS VOID AS $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM talent_event WHERE talent_id = p_talent_id AND event_id = p_event_id) THEN
        RAISE EXCEPTION 'No record found for Talent ID % in Event ID %.', p_talent_id, p_event_id;
    END IF;

    UPDATE talent_event
    SET
        attendance_date = COALESCE(p_attendance_date, attendance_date),
        role = COALESCE(p_role, role)
    WHERE talent_id = p_talent_id AND event_id = p_event_id;

    RAISE NOTICE 'TalentEvent (Talent %, Event %) updated successfully.', p_talent_id, p_event_id;
END;
$$ LANGUAGE plpgsql;
