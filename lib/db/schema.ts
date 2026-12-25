import { pgTable, serial, text, timestamp } from 'drizzle-orm/pg-core'

export const enquiries = pgTable('enquiries', {
  id: serial('id').primaryKey(),
  name: text('name').notNull(),
  email: text('email').notNull(),
  phone: text('phone').notNull().default(''),
  courseSlug: text('course_slug').notNull().default(''),
  courseName: text('course_name').notNull().default(''),
  learnerLevel: text('learner_level').notNull().default(''),
  message: text('message').notNull().default(''),
  source: text('source').notNull().default('contact'),
  createdAt: timestamp('created_at', { withTimezone: true }).notNull().defaultNow(),
})
