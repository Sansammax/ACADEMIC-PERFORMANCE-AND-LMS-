const { Client } = require('pg');
const fs = require('fs');

const client = new Client({ connectionString: 'postgres://postgres.rwzqfzbsyyrrswpiusrs:-ybWL$%_9mQfxYt@aws-1-ap-south-1.pooler.supabase.com:6543/postgres' });

async function run() {
    await client.connect();
    const admins = await client.query("SELECT register_number, role, dob FROM users WHERE role='admin' LIMIT 5");
    const teachers = await client.query("SELECT register_number, role, dob FROM users WHERE role='teacher' LIMIT 5");
    const students = await client.query("SELECT register_number, role, dob FROM users WHERE role='student' LIMIT 5");

    const data = {
        admins: admins.rows,
        teachers: teachers.rows,
        students: students.rows
    };

    fs.writeFileSync('users_export.json', JSON.stringify(data, null, 2));
    process.exit(0);
}

run().catch(e => {
    console.error(e);
    process.exit(1);
});
