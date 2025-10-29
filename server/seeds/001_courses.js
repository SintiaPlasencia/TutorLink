export async function seed(knex) {
    await knex('course').del();
    await knex('course').insert([
      { course_code: 'CSC 340', course_name: 'Data Structures & Algorithms', department: 'CSC', course_number: '340' },
      { course_code: 'CSC 413', course_name: 'Software Development',        department: 'CSC', course_number: '413' },
      { course_code: 'CSC 648', course_name: 'Software Engineering',        department: 'CSC', course_number: '648' },
      { course_code: 'MATH 226', course_name: 'Calculus I',                 department: 'MATH', course_number: '226' },
    ]);
  }
  