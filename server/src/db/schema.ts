import { serial, text, pgTable, timestamp, integer, boolean, pgEnum } from 'drizzle-orm/pg-core';
import { relations } from 'drizzle-orm';

// Define enums for better type safety
export const userRoleEnum = pgEnum('user_role', ['BDM', 'Management']);
export const customerSegmentationEnum = pgEnum('customer_segmentation', ['Enquiring', 'Existing']);
export const visitTypeEnum = pgEnum('visit_type', ['F2F', 'Teams', 'Email', 'Call']);
export const opportunityStatusEnum = pgEnum('opportunity_status', ['Enquiring', 'Existing Fleet', 'New Prospect', 'Order Update', 'Sale']);

// Users table
export const usersTable = pgTable('users', {
  id: serial('id').primaryKey(),
  email: text('email').notNull().unique(),
  name: text('name').notNull(),
  role: userRoleEnum('role').notNull(),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Companies table
export const companiesTable = pgTable('companies', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  registration_number: text('registration_number'),
  primary_address: text('primary_address').notNull(),
  fleet_size: integer('fleet_size'),
  current_audi_size: integer('current_audi_size'),
  customer_segmentation: customerSegmentationEnum('customer_segmentation').notNull(),
  assigned_bdm_id: integer('assigned_bdm_id').notNull().references(() => usersTable.id),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Contacts table
export const contactsTable = pgTable('contacts', {
  id: serial('id').primaryKey(),
  company_id: integer('company_id').notNull().references(() => companiesTable.id),
  name: text('name').notNull(),
  role: text('role').notNull(),
  telephone: text('telephone'),
  email: text('email'),
  site_location: text('site_location'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Visits table
export const visitsTable = pgTable('visits', {
  id: serial('id').primaryKey(),
  company_id: integer('company_id').notNull().references(() => companiesTable.id),
  contact_id: integer('contact_id').notNull().references(() => contactsTable.id),
  bdm_id: integer('bdm_id').notNull().references(() => usersTable.id),
  date: timestamp('date').notNull(),
  type: visitTypeEnum('type').notNull(),
  analysis: text('analysis').array().notNull(), // Array of analysis options
  notes: text('notes').notNull(),
  next_action_date: timestamp('next_action_date'),
  outcome: text('outcome'),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Opportunities table
export const opportunitiesTable = pgTable('opportunities', {
  id: serial('id').primaryKey(),
  company_id: integer('company_id').notNull().references(() => companiesTable.id),
  contact_id: integer('contact_id').notNull().references(() => contactsTable.id),
  bdm_id: integer('bdm_id').notNull().references(() => usersTable.id),
  status: opportunityStatusEnum('status').notNull(),
  test_drive_completed: boolean('test_drive_completed').notNull().default(false),
  quote_provided: boolean('quote_provided').notNull().default(false),
  created_at: timestamp('created_at').defaultNow().notNull(),
  updated_at: timestamp('updated_at').defaultNow().notNull(),
});

// Define relations for better query capabilities
export const usersRelations = relations(usersTable, ({ many }) => ({
  assignedCompanies: many(companiesTable),
  visits: many(visitsTable),
  opportunities: many(opportunitiesTable),
}));

export const companiesRelations = relations(companiesTable, ({ one, many }) => ({
  assignedBdm: one(usersTable, {
    fields: [companiesTable.assigned_bdm_id],
    references: [usersTable.id],
  }),
  contacts: many(contactsTable),
  visits: many(visitsTable),
  opportunities: many(opportunitiesTable),
}));

export const contactsRelations = relations(contactsTable, ({ one, many }) => ({
  company: one(companiesTable, {
    fields: [contactsTable.company_id],
    references: [companiesTable.id],
  }),
  visits: many(visitsTable),
  opportunities: many(opportunitiesTable),
}));

export const visitsRelations = relations(visitsTable, ({ one }) => ({
  company: one(companiesTable, {
    fields: [visitsTable.company_id],
    references: [companiesTable.id],
  }),
  contact: one(contactsTable, {
    fields: [visitsTable.contact_id],
    references: [contactsTable.id],
  }),
  bdm: one(usersTable, {
    fields: [visitsTable.bdm_id],
    references: [usersTable.id],
  }),
}));

export const opportunitiesRelations = relations(opportunitiesTable, ({ one }) => ({
  company: one(companiesTable, {
    fields: [opportunitiesTable.company_id],
    references: [companiesTable.id],
  }),
  contact: one(contactsTable, {
    fields: [opportunitiesTable.contact_id],
    references: [contactsTable.id],
  }),
  bdm: one(usersTable, {
    fields: [opportunitiesTable.bdm_id],
    references: [usersTable.id],
  }),
}));

// TypeScript types for the table schemas
export type User = typeof usersTable.$inferSelect;
export type NewUser = typeof usersTable.$inferInsert;
export type Company = typeof companiesTable.$inferSelect;
export type NewCompany = typeof companiesTable.$inferInsert;
export type Contact = typeof contactsTable.$inferSelect;
export type NewContact = typeof contactsTable.$inferInsert;
export type Visit = typeof visitsTable.$inferSelect;
export type NewVisit = typeof visitsTable.$inferInsert;
export type Opportunity = typeof opportunitiesTable.$inferSelect;
export type NewOpportunity = typeof opportunitiesTable.$inferInsert;

// Export all tables for proper query building
export const tables = {
  users: usersTable,
  companies: companiesTable,
  contacts: contactsTable,
  visits: visitsTable,
  opportunities: opportunitiesTable,
};