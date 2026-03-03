CREATE OR REPLACE FUNCTION update_manager_staff(
    p_manager_id INT,
    p_manager_real_name VARCHAR,
    p_manager_stage_name VARCHAR,
    p_department VARCHAR,
    p_contact_info VARCHAR
)
RETURNS VOID AS $$
BEGIN
    IF NOT EXISTS (SELECT 1 FROM manager_staffs WHERE manager_id = p_manager_id) THEN
        RAISE EXCEPTION 'Manager Staff with ID % does not exist.', p_manager_id;
    END IF;

    UPDATE manager_staffs
    SET
        manager_real_name = COALESCE(p_manager_real_name, manager_real_name),
        manager_stage_name = COALESCE(p_manager_stage_name, manager_stage_name),
        department = COALESCE(p_department, department),
        contact_info = COALESCE(p_contact_info, contact_info)
    WHERE manager_id = p_manager_id;

    RAISE NOTICE 'Manager Staff ID % updated successfully.', p_manager_id;
END;
$$ LANGUAGE plpgsql;