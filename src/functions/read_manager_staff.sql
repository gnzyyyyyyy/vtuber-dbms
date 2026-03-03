CREATE OR REPLACE FUNCTION read_manager_staffs()
RETURNS TABLE (
    manager_id INT,
    manager_real_name VARCHAR,
    manager_stage_name VARCHAR,
    department VARCHAR,
    contact_info TEXT
) AS $$
BEGIN
    RETURN QUERY
    SELECT 
        ms.manager_id, 
        ms.manager_real_name, 
        ms.manager_stage_name, 
        ms.department, 
        ms.contact_info
    FROM manager_staffs ms
    ORDER BY ms.manager_id;
END;
$$ LANGUAGE plpgsql;

