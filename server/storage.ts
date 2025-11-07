import {
  type Template,
  type InsertTemplate,
  type Project,
  type InsertProject,
  type Asset,
  type InsertAsset,
} from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  // Templates
  getTemplates(): Promise<Template[]>;
  getTemplate(id: string): Promise<Template | undefined>;
  createTemplate(template: InsertTemplate): Promise<Template>;
  
  // Projects
  getProjects(): Promise<Project[]>;
  getProject(id: string): Promise<Project | undefined>;
  createProject(project: InsertProject): Promise<Project>;
  updateProject(id: string, updates: Partial<InsertProject>): Promise<Project | undefined>;
  deleteProject(id: string): Promise<boolean>;
  
  // Assets
  getAssets(): Promise<Asset[]>;
  getAsset(id: string): Promise<Asset | undefined>;
  createAsset(asset: InsertAsset): Promise<Asset>;
  deleteAsset(id: string): Promise<boolean>;
}

export class MemStorage implements IStorage {
  private templates: Map<string, Template>;
  private projects: Map<string, Project>;
  private assets: Map<string, Asset>;

  constructor() {
    this.templates = new Map();
    this.projects = new Map();
    this.assets = new Map();
    
    // Seed initial templates
    this.seedTemplates();
  }

  private seedTemplates() {
    const sampleTemplates: Omit<Template, 'id'>[] = [
      {
        name: "Elegant Wedding Invitation",
        category: "wedding",
        thumbnail: "/attached_assets/generated_images/Wedding_invitation_template_9b9ba9dd.png",
        pages: [{
          id: "page-1",
          elements: [],
          background: { type: "color", value: "#FFFFFF" }
        }],
      },
      {
        name: "Modern Resume",
        category: "cv",
        thumbnail: "/attached_assets/generated_images/Modern_CV_template_5a7a1f83.png",
        pages: [{
          id: "page-1",
          elements: [],
          background: { type: "color", value: "#FFFFFF" }
        }],
      },
      {
        name: "Birthday Party Invitation",
        category: "birthday",
        thumbnail: "/attached_assets/generated_images/Birthday_invitation_template_fe026276.png",
        pages: [{
          id: "page-1",
          elements: [],
          background: { type: "color", value: "#FFFFFF" }
        }],
      },
      {
        name: "Professional Biodata",
        category: "biodata",
        thumbnail: "/attached_assets/generated_images/Biodata_template_74264543.png",
        pages: [{
          id: "page-1",
          elements: [],
          background: { type: "color", value: "#FFFFFF" }
        }],
      },
      {
        name: "Business Card",
        category: "business-card",
        thumbnail: "/attached_assets/generated_images/Business_card_template_c69dedf0.png",
        pages: [{
          id: "page-1",
          elements: [],
          background: { type: "color", value: "#FFFFFF" }
        }],
      },
      {
        name: "Certificate of Achievement",
        category: "certificate",
        thumbnail: "/attached_assets/generated_images/Certificate_template_337c520a.png",
        pages: [{
          id: "page-1",
          elements: [],
          background: { type: "color", value: "#FFFFFF" }
        }],
      },
    ];

    sampleTemplates.forEach((template) => {
      const id = randomUUID();
      this.templates.set(id, { ...template, id });
    });
  }

  // Templates
  async getTemplates(): Promise<Template[]> {
    return Array.from(this.templates.values());
  }

  async getTemplate(id: string): Promise<Template | undefined> {
    return this.templates.get(id);
  }

  async createTemplate(insertTemplate: InsertTemplate): Promise<Template> {
    const id = randomUUID();
    const template: Template = { ...insertTemplate, id };
    this.templates.set(id, template);
    return template;
  }

  // Projects
  async getProjects(): Promise<Project[]> {
    return Array.from(this.projects.values());
  }

  async getProject(id: string): Promise<Project | undefined> {
    return this.projects.get(id);
  }

  async createProject(insertProject: InsertProject): Promise<Project> {
    const id = randomUUID();
    const now = Math.floor(Date.now() / 1000);
    const project: Project = {
      ...insertProject,
      id,
      createdAt: now,
      updatedAt: now,
    };
    this.projects.set(id, project);
    return project;
  }

  async updateProject(id: string, updates: Partial<InsertProject>): Promise<Project | undefined> {
    const project = this.projects.get(id);
    if (!project) return undefined;

    const updatedProject: Project = {
      ...project,
      ...updates,
      updatedAt: Math.floor(Date.now() / 1000),
    };
    this.projects.set(id, updatedProject);
    return updatedProject;
  }

  async deleteProject(id: string): Promise<boolean> {
    return this.projects.delete(id);
  }

  // Assets
  async getAssets(): Promise<Asset[]> {
    return Array.from(this.assets.values());
  }

  async getAsset(id: string): Promise<Asset | undefined> {
    return this.assets.get(id);
  }

  async createAsset(insertAsset: InsertAsset): Promise<Asset> {
    const id = randomUUID();
    const now = Math.floor(Date.now() / 1000);
    const asset: Asset = {
      ...insertAsset,
      id,
      uploadedAt: now,
    };
    this.assets.set(id, asset);
    return asset;
  }

  async deleteAsset(id: string): Promise<boolean> {
    return this.assets.delete(id);
  }
}

export const storage = new MemStorage();
