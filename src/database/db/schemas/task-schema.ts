import { pgTable, serial, text, timestamp, uuid } from "drizzle-orm/pg-core";
import { user } from "./auth-schema";
import { relations } from "drizzle-orm";


export const taskTable = pgTable('tasks', {
    id: uuid().primaryKey().defaultRandom(),
    task: text().notNull(),
    user_id: text().notNull().references(() => user.id, { onDelete: 'cascade' }),
    created_at: timestamp().defaultNow().notNull(),
    updated_at: timestamp().defaultNow().$onUpdate(() => new Date()).notNull(),
});


// ralations
export const taskRelations = relations(taskTable, ({ many, one }) => ({
    user: one(user, {
        fields: [taskTable.user_id],
        references: [user.id]
    })
}))