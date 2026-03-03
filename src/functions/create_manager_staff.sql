CREATE OR REPLACE FUNCTION create_manager_staff(
	p_manager_real_name VARCHAR,
	p_manager_stage_name VARCHAR,
	p_department VARCHAR,
	p_contact_info VARCHAR
)
RETURNS VOID AS $$
BEGIN
	INSERT INTO manager_staffs (
		manager_real_name,
		manager_stage_name,
		department,
		contact_info
	)
	VALUES (
		p_manager_real_name,
		p_manager_stage_name,
		p_department,
		p_contact_info
	);

	RAISE NOTICE 'Manager Staff % (% in % department) added successfully.', p_manager_stage_name, p_manager_real_name, p_department;
END;
$$ LANGUAGE plpgsql;

