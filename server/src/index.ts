import { initTRPC } from '@trpc/server';
import { createHTTPServer } from '@trpc/server/adapters/standalone';
import 'dotenv/config';
import cors from 'cors';
import superjson from 'superjson';

// Import schemas
import {
  createUserInputSchema,
  updateUserInputSchema,
  createCompanyInputSchema,
  updateCompanyInputSchema,
  createContactInputSchema,
  updateContactInputSchema,
  createVisitInputSchema,
  updateVisitInputSchema,
  createOpportunityInputSchema,
  updateOpportunityInputSchema,
  getByIdInputSchema,
  getVisitsByFiltersInputSchema,
  getUserAccessContextInputSchema
} from './schema';

// Import handlers
import {
  createUser,
  getUsers,
  getUserById,
  updateUser,
  deleteUser
} from './handlers/user_handlers';

import {
  createCompany,
  getCompanies,
  getCompaniesByUser,
  getCompanyById,
  updateCompany,
  deleteCompany
} from './handlers/company_handlers';

import {
  createContact,
  getContacts,
  getContactsByUser,
  getContactsByCompany,
  getContactById,
  updateContact,
  deleteContact
} from './handlers/contact_handlers';

import {
  createVisit,
  getVisits,
  getVisitsByUser,
  getVisitsByFilters,
  getVisitById,
  updateVisit,
  deleteVisit
} from './handlers/visit_handlers';

import {
  createOpportunity,
  getOpportunities,
  getOpportunitiesByUser,
  getOpportunitiesByCompany,
  getOpportunityById,
  updateOpportunity,
  deleteOpportunity
} from './handlers/opportunity_handlers';

const t = initTRPC.create({
  transformer: superjson,
});

const publicProcedure = t.procedure;
const router = t.router;

const appRouter = router({
  // Health check
  healthcheck: publicProcedure.query(() => {
    return { status: 'ok', timestamp: new Date().toISOString() };
  }),

  // User management routes
  users: router({
    create: publicProcedure
      .input(createUserInputSchema)
      .mutation(({ input }) => createUser(input)),
    
    getAll: publicProcedure
      .query(() => getUsers()),
    
    getById: publicProcedure
      .input(getByIdInputSchema)
      .query(({ input }) => getUserById(input)),
    
    update: publicProcedure
      .input(updateUserInputSchema)
      .mutation(({ input }) => updateUser(input)),
    
    delete: publicProcedure
      .input(getByIdInputSchema)
      .mutation(({ input }) => deleteUser(input)),
  }),

  // Company management routes
  companies: router({
    create: publicProcedure
      .input(createCompanyInputSchema)
      .mutation(({ input }) => createCompany(input)),
    
    getAll: publicProcedure
      .query(() => getCompanies()),
    
    getByUser: publicProcedure
      .input(getUserAccessContextInputSchema)
      .query(({ input }) => getCompaniesByUser(input)),
    
    getById: publicProcedure
      .input(getByIdInputSchema)
      .query(({ input }) => getCompanyById(input)),
    
    update: publicProcedure
      .input(updateCompanyInputSchema)
      .mutation(({ input }) => updateCompany(input)),
    
    delete: publicProcedure
      .input(getByIdInputSchema)
      .mutation(({ input }) => deleteCompany(input)),
  }),

  // Contact management routes
  contacts: router({
    create: publicProcedure
      .input(createContactInputSchema)
      .mutation(({ input }) => createContact(input)),
    
    getAll: publicProcedure
      .query(() => getContacts()),
    
    getByUser: publicProcedure
      .input(getUserAccessContextInputSchema)
      .query(({ input }) => getContactsByUser(input)),
    
    getByCompany: publicProcedure
      .input(getByIdInputSchema)
      .query(({ input }) => getContactsByCompany(input)),
    
    getById: publicProcedure
      .input(getByIdInputSchema)
      .query(({ input }) => getContactById(input)),
    
    update: publicProcedure
      .input(updateContactInputSchema)
      .mutation(({ input }) => updateContact(input)),
    
    delete: publicProcedure
      .input(getByIdInputSchema)
      .mutation(({ input }) => deleteContact(input)),
  }),

  // Visit management routes
  visits: router({
    create: publicProcedure
      .input(createVisitInputSchema)
      .mutation(({ input }) => createVisit(input)),
    
    getAll: publicProcedure
      .query(() => getVisits()),
    
    getByUser: publicProcedure
      .input(getUserAccessContextInputSchema)
      .query(({ input }) => getVisitsByUser(input)),
    
    getByFilters: publicProcedure
      .input(getVisitsByFiltersInputSchema)
      .query(({ input }) => getVisitsByFilters(input)),
    
    getById: publicProcedure
      .input(getByIdInputSchema)
      .query(({ input }) => getVisitById(input)),
    
    update: publicProcedure
      .input(updateVisitInputSchema)
      .mutation(({ input }) => updateVisit(input)),
    
    delete: publicProcedure
      .input(getByIdInputSchema)
      .mutation(({ input }) => deleteVisit(input)),
  }),

  // Opportunity management routes  
  opportunities: router({
    create: publicProcedure
      .input(createOpportunityInputSchema)
      .mutation(({ input }) => createOpportunity(input)),
    
    getAll: publicProcedure
      .query(() => getOpportunities()),
    
    getByUser: publicProcedure
      .input(getUserAccessContextInputSchema)
      .query(({ input }) => getOpportunitiesByUser(input)),
    
    getByCompany: publicProcedure
      .input(getByIdInputSchema)
      .query(({ input }) => getOpportunitiesByCompany(input)),
    
    getById: publicProcedure
      .input(getByIdInputSchema)
      .query(({ input }) => getOpportunityById(input)),
    
    update: publicProcedure
      .input(updateOpportunityInputSchema)
      .mutation(({ input }) => updateOpportunity(input)),
    
    delete: publicProcedure
      .input(getByIdInputSchema)
      .mutation(({ input }) => deleteOpportunity(input)),
  }),
});

export type AppRouter = typeof appRouter;

async function start() {
  const port = process.env['SERVER_PORT'] || 2022;
  const server = createHTTPServer({
    middleware: (req, res, next) => {
      cors()(req, res, next);
    },
    router: appRouter,
    createContext() {
      return {};
    },
  });
  server.listen(port);
  console.log(`TRPC CRM Fleet Management server listening at port: ${port}`);
}

start();