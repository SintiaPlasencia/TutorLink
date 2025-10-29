export async function up(knex) {
    await knex.schema.createTable('tutor_application', (t) => {
      t.increments('application_id').primary();
      t.integer('applicant_user_id').unsigned().notNullable()
        .references('user_id').inTable('user_account').onDelete('CASCADE');
  
      t.text('courses_applied');   // text list for M2
      t.decimal('gpa', 3, 2);
      t.text('experience_text');
      t.enum('status', ['pending','approved','rejected'])
        .notNullable().defaultTo('pending');
  
      t.timestamp('submitted_at').defaultTo(knex.fn.now());
      t.timestamp('reviewed_at');
      t.integer('reviewer_user_id').unsigned()
        .references('user_id').inTable('user_account');
    });
  }
  
  export async function down(knex) {
    await knex.schema.dropTableIfExists('tutor_application');
  }
  