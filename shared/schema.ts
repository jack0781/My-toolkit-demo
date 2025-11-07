import { sql } from "drizzle-orm";
import { pgTable, text, varchar, jsonb, integer } from "drizzle-orm/pg-core";
import { createInsertSchema } from "drizzle-zod";
import { z } from "zod";

// Element types for canvas
export type ElementType = 'text' | 'image' | 'shape' | 'frame' | 'background';

export interface CanvasElement {
  id: string;
  type: ElementType;
  x: number;
  y: number;
  width: number;
  height: number;
  rotation: number;
  opacity: number;
  zIndex: number;
  // Text properties
  text?: string;
  fontSize?: number;
  fontFamily?: string;
  fontWeight?: string;
  textAlign?: string;
  color?: string;
  // Image properties
  src?: string;
  // Shape properties
  shape?: 'rectangle' | 'circle' | 'triangle' | 'line';
  fill?: string;
  stroke?: string;
  strokeWidth?: number;
  // Frame properties
  frameStyle?: string;
}

export interface Page {
  id: string;
  elements: CanvasElement[];
  background?: {
    type: 'color' | 'image';
    value: string;
  };
}

// Templates table
export const templates = pgTable("templates", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  category: text("category").notNull(), // 'wedding', 'birthday', 'cv', 'biodata', 'certificate', 'business-card'
  thumbnail: text("thumbnail").notNull(),
  pages: jsonb("pages").$type<Page[]>().notNull(),
});

// User projects table
export const projects = pgTable("projects", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  category: text("category").notNull(),
  pages: jsonb("pages").$type<Page[]>().notNull(),
  thumbnail: text("thumbnail"),
  createdAt: integer("created_at").notNull().default(sql`extract(epoch from now())`),
  updatedAt: integer("updated_at").notNull().default(sql`extract(epoch from now())`),
});

// Uploaded assets table
export const assets = pgTable("assets", {
  id: varchar("id").primaryKey().default(sql`gen_random_uuid()`),
  name: text("name").notNull(),
  type: text("type").notNull(), // 'image', 'background'
  url: text("url").notNull(),
  uploadedAt: integer("uploaded_at").notNull().default(sql`extract(epoch from now())`),
});

// Insert schemas
export const insertTemplateSchema = createInsertSchema(templates).omit({
  id: true,
});

export const insertProjectSchema = createInsertSchema(projects).omit({
  id: true,
  createdAt: true,
  updatedAt: true,
});

export const insertAssetSchema = createInsertSchema(assets).omit({
  id: true,
  uploadedAt: true,
});

// Types
export type InsertTemplate = z.infer<typeof insertTemplateSchema>;
export type Template = typeof templates.$inferSelect;

export type InsertProject = z.infer<typeof insertProjectSchema>;
export type Project = typeof projects.$inferSelect;

export type InsertAsset = z.infer<typeof insertAssetSchema>;
export type Asset = typeof assets.$inferSelect;

// AI Generation request/response types
export interface AIGenerateRequest {
  type: 'cv' | 'biodata';
  data: {
    fullName?: string;
    email?: string;
    phone?: string;
    address?: string;
    summary?: string;
    experience?: string;
    education?: string;
    skills?: string;
    // Biodata specific
    dateOfBirth?: string;
    gender?: string;
    maritalStatus?: string;
    religion?: string;
    occupation?: string;
    familyDetails?: string;
  };
}

export interface AIGenerateResponse {
  content: string;
  suggestions: {
    summary?: string;
    skills?: string[];
    experience?: string[];
    education?: string[];
  };
}
