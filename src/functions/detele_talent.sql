CREATE OR REPLACE FUNCTION delete_manager_staff(p_manager_id INT)
RETURNS VOID AS $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM manager_staffs WHERE manager_id = p_manager_id) THEN
        RAISE EXCEPTION 'Manager Staff with ID % does not exist.', p_manager_id;
    END IF;

    DELETE FROM manager_staffs WHERE manager_id = p_manager_id;

    RAISE NOTICE 'Manager Staff ID % deleted successfully.', p_manager_id;
END;
$$ LANGUAGE plpgsql;