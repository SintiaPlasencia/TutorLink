/**
 * Migration: Add VP fields to tutor_post table
 * Adds hourly_rate and profile_image_url for Vertical Prototype
 */

export const up = async (knex) => {
  await knex.schema.alterTable("tutor_post", (table) => {
    table.decimal("hourly_rate", 6, 2);
    table.string("profile_image_url", 500);
  });
};

export const down = async (knex) => {
  await knex.schema.alterTable("tutor_post", (table) => {
    table.dropColumn("hourly_rate");
    table.dropColumn("profile_image_url");
  });
};

