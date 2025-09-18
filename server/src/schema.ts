import { z } from 'zod';

// User schema
export const userSchema = z.object({
  id: z.number(),
  email: z.string().email(),
  name: z.string(),
  role: z.enum(['BDM', 'Management']),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date(),
});

export type User = z.infer<typeof userSchema>;

// Company schema
export const companySchema = z.object({
  id: z.number(),
  name: z.string(),
  registration_number: z.string().nullable(),
  primary_address: z.string(),
  fleet_size: z.number().int().nonnegative().nullable(),
  current_audi_size: z.number().int().nonnegative().nullable(),
  customer_segmentation: z.enum(['Enquiring', 'Existing']),
  assigned_bdm_id: z.number(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date(),
});

export type Company = z.infer<typeof companySchema>;

// Contact schema
export const contactSchema = z.object({
  id: z.number(),
  company_id: z.number(),
  name: z.string(),
  role: z.string(),
  telephone: z.string().nullable(),
  email: z.string().email().nullable(),
  site_location: z.string().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date(),
});

export type Contact = z.infer<typeof contactSchema>;

// Visit schema
export const visitSchema = z.object({
  id: z.number(),
  company_id: z.number(),
  contact_id: z.number(),
  bdm_id: z.number(),
  date: z.coerce.date(),
  type: z.enum(['F2F', 'Teams', 'Email', 'Call']),
  analysis: z.array(z.enum(['Calls', 'Quotes', 'Test Drives'])),
  notes: z.string(),
  next_action_date: z.coerce.date().nullable(),
  outcome: z.string().nullable(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date(),
});

export type Visit = z.infer<typeof visitSchema>;

// Opportunity schema
export const opportunitySchema = z.object({
  id: z.number(),
  company_id: z.number(),
  contact_id: z.number(),
  bdm_id: z.number(),
  status: z.enum(['Enquiring', 'Existing Fleet', 'New Prospect', 'Order Update', 'Sale']),
  test_drive_completed: z.boolean(),
  quote_provided: z.boolean(),
  created_at: z.coerce.date(),
  updated_at: z.coerce.date(),
});

export type Opportunity = z.infer<typeof opportunitySchema>;

// Input schemas for creating entities
export const createUserInputSchema = z.object({
  email: z.string().email(),
  name: z.string(),
  role: z.enum(['BDM', 'Management']),
});

export type CreateUserInput = z.infer<typeof createUserInputSchema>;

export const createCompanyInputSchema = z.object({
  name: z.string(),
  registration_number: z.string().nullable(),
  primary_address: z.string(),
  fleet_size: z.number().int().nonnegative().nullable(),
  current_audi_size: z.number().int().nonnegative().nullable(),
  customer_segmentation: z.enum(['Enquiring', 'Existing']),
  assigned_bdm_id: z.number(),
});

export type CreateCompanyInput = z.infer<typeof createCompanyInputSchema>;

export const createContactInputSchema = z.object({
  company_id: z.number(),
  name: z.string(),
  role: z.string(),
  telephone: z.string().nullable(),
  email: z.string().email().nullable(),
  site_location: z.string().nullable(),
});

export type CreateContactInput = z.infer<typeof createContactInputSchema>;

export const createVisitInputSchema = z.object({
  company_id: z.number(),
  contact_id: z.number(),
  bdm_id: z.number(),
  date: z.coerce.date(),
  type: z.enum(['F2F', 'Teams', 'Email', 'Call']),
  analysis: z.array(z.enum(['Calls', 'Quotes', 'Test Drives'])),
  notes: z.string(),
  next_action_date: z.coerce.date().nullable(),
  outcome: z.string().nullable(),
});

export type CreateVisitInput = z.infer<typeof createVisitInputSchema>;

export const createOpportunityInputSchema = z.object({
  company_id: z.number(),
  contact_id: z.number(),
  bdm_id: z.number(),
  status: z.enum(['Enquiring', 'Existing Fleet', 'New Prospect', 'Order Update', 'Sale']),
  test_drive_completed: z.boolean(),
  quote_provided: z.boolean(),
});

export type CreateOpportunityInput = z.infer<typeof createOpportunityInputSchema>;

// Update input schemas
export const updateUserInputSchema = z.object({
  id: z.number(),
  email: z.string().email().optional(),
  name: z.string().optional(),
  role: z.enum(['BDM', 'Management']).optional(),
});

export type UpdateUserInput = z.infer<typeof updateUserInputSchema>;

export const updateCompanyInputSchema = z.object({
  id: z.number(),
  name: z.string().optional(),
  registration_number: z.string().nullable().optional(),
  primary_address: z.string().optional(),
  fleet_size: z.number().int().nonnegative().nullable().optional(),
  current_audi_size: z.number().int().nonnegative().nullable().optional(),
  customer_segmentation: z.enum(['Enquiring', 'Existing']).optional(),
  assigned_bdm_id: z.number().optional(),
});

export type UpdateCompanyInput = z.infer<typeof updateCompanyInputSchema>;

export const updateContactInputSchema = z.object({
  id: z.number(),
  company_id: z.number().optional(),
  name: z.string().optional(),
  role: z.string().optional(),
  telephone: z.string().nullable().optional(),
  email: z.string().email().nullable().optional(),
  site_location: z.string().nullable().optional(),
});

export type UpdateContactInput = z.infer<typeof updateContactInputSchema>;

export const updateVisitInputSchema = z.object({
  id: z.number(),
  company_id: z.number().optional(),
  contact_id: z.number().optional(),
  bdm_id: z.number().optional(),
  date: z.coerce.date().optional(),
  type: z.enum(['F2F', 'Teams', 'Email', 'Call']).optional(),
  analysis: z.array(z.enum(['Calls', 'Quotes', 'Test Drives'])).optional(),
  notes: z.string().optional(),
  next_action_date: z.coerce.date().nullable().optional(),
  outcome: z.string().nullable().optional(),
});

export type UpdateVisitInput = z.infer<typeof updateVisitInputSchema>;

export const updateOpportunityInputSchema = z.object({
  id: z.number(),
  company_id: z.number().optional(),
  contact_id: z.number().optional(),
  bdm_id: z.number().optional(),
  status: z.enum(['Enquiring', 'Existing Fleet', 'New Prospect', 'Order Update', 'Sale']).optional(),
  test_drive_completed: z.boolean().optional(),
  quote_provided: z.boolean().optional(),
});

export type UpdateOpportunityInput = z.infer<typeof updateOpportunityInputSchema>;

// Query schemas
export const getByIdInputSchema = z.object({
  id: z.number(),
});

export type GetByIdInput = z.infer<typeof getByIdInputSchema>;

export const getVisitsByFiltersInputSchema = z.object({
  bdm_id: z.number().optional(),
  company_id: z.number().optional(),
  start_date: z.coerce.date().optional(),
  end_date: z.coerce.date().optional(),
});

export type GetVisitsByFiltersInput = z.infer<typeof getVisitsByFiltersInputSchema>;

export const getUserAccessContextInputSchema = z.object({
  user_id: z.number(),
});

export type GetUserAccessContextInput = z.infer<typeof getUserAccessContextInputSchema>;