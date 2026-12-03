import { z } from 'zod';
export const assetStatus = z.enum([
  'operativo',
  'sospechoso',
  'comprometido',
  'aislado',
  'en recuperación',
  'recuperado',
]);
export const metricsSchema = z.object({
  propagation: z.number().min(0).max(100),
  impact: z.number().min(0).max(100),
  evidence: z.number().min(0).max(100),
});
export const conditionSchema = z.object({
  field: z.enum([
    'propagation',
    'impact',
    'evidence',
    'flag',
    'backup',
    'threat',
    'contained',
    'eradicated',
    'recovered',
    'decisions',
  ]),
  key: z.string().optional(),
  op: z.enum(['eq', 'ne', 'gte', 'lte']),
  value: z.union([z.string(), z.number(), z.boolean()]),
});
export const effectSchema = z.object({
  delta: z.object({ propagation: z.number(), impact: z.number(), evidence: z.number() }),
  assets: z.array(z.object({ id: z.string(), status: assetStatus })).default([]),
  affected: z.array(z.string()).default([]),
  unlock: z.array(z.string()).default([]),
  lose: z.array(z.string()).default([]),
  flags: z.record(z.string(), z.boolean()).default({}),
  backup: z.enum(['desconocido', 'protegido', 'verificado', 'dañado']).optional(),
  threat: z.enum(['activa', 'erradicada']).optional(),
  contained: z.boolean().optional(),
  eradicated: z.boolean().optional(),
  recovered: z.boolean().optional(),
  affectedStatus: assetStatus.optional(),
});
export const optionSchema = z.object({
  id: z.string(),
  title: z.string(),
  description: z.string(),
  requires: z.array(conditionSchema).default([]),
  blockedReason: z.string().default('No se cumplen las condiciones previas.'),
  effects: effectSchema,
  event: z.string(),
  rationale: z.string(),
  recommendation: z.string(),
  quality: z.enum(['strength', 'risk', 'tradeoff']),
  minutes: z.number().int().positive(),
  next: z.string().nullable(),
  branches: z.array(z.object({ when: z.array(conditionSchema), next: z.string() })).default([]),
});
export const scenarioSchema = z.object({
  metadata: z.object({
    id: z.string(),
    version: z.string(),
    title: z.string(),
    incident: z.string(),
    university: z.string(),
    subject: z.string(),
    team: z.string(),
    date: z.string(),
    company: z.string(),
    location: z.string(),
    activity: z.string(),
  }),
  narrative: z.string(),
  infrastructure: z.object({
    employees: z.number(),
    workstations: z.number(),
    servers: z.number(),
    departments: z.array(z.string()),
    assets: z.array(
      z.object({
        id: z.string(),
        department: z.string(),
        type: z.string(),
        ip: z.string(),
        status: assetStatus,
      }),
    ),
  }),
  initial: z.object({
    metrics: metricsSchema,
    situation: z.string(),
    evidence: z.array(z.string()),
    affected: z.array(z.string()),
    minutes: z.number(),
  }),
  situations: z.array(
    z.object({
      id: z.string(),
      stage: z.number().int().min(1).max(7),
      title: z.string(),
      narrative: z.string(),
      options: z.array(optionSchema).min(2).max(4),
    }),
  ),
  evidence: z.array(
    z.object({
      id: z.string(),
      title: z.string(),
      timestamp: z.string(),
      source: z.string(),
      category: z.string(),
      severity: z.enum(['media', 'alta', 'crítica']),
      asset: z.string(),
      description: z.string(),
      log: z.string(),
      interpretation: z.string(),
      confidence: z.number().min(0).max(100),
      technique: z.string().nullable(),
      assessment: z.enum(['sospechosa', 'inferida', 'confirmada']),
      unlock: z.string(),
      volatile: z.boolean().default(false),
    }),
  ),
  techniques: z.array(
    z.object({
      id: z.string(),
      name: z.string(),
      tactic: z.string(),
      description: z.string(),
      interpretation: z.string(),
      url: z.url(),
    }),
  ),
  outcomes: z.object({ success: z.string(), partial: z.string(), critical: z.string() }),
  recommendations: z.array(z.string()),
  hints: z.array(z.object({ when: z.array(conditionSchema), text: z.string() })),
  reference: z.array(z.string()),
  references: z.array(z.object({ title: z.string(), url: z.url() })),
});
export type Scenario = z.infer<typeof scenarioSchema>;
export type Condition = z.infer<typeof conditionSchema>;
export type Option = z.infer<typeof optionSchema>;
export type Metrics = z.infer<typeof metricsSchema>;
export type AssetStatus = z.infer<typeof assetStatus>;
export interface Snapshot {
  metrics: Metrics;
  situation: string | null;
  decisions: number;
  status: 'en curso' | 'finalizado';
  assets: Record<string, AssetStatus>;
  affected: string[];
  available: string[];
  lost: string[];
  flags: Record<string, boolean>;
  backup: 'desconocido' | 'protegido' | 'verificado' | 'dañado';
  threat: 'activa' | 'erradicada';
  contained: boolean;
  eradicated: boolean;
  recovered: boolean;
  minutes: number;
}
export interface Decision {
  optionId: string;
  title: string;
  justification: string;
  before: Snapshot;
  after: Snapshot;
  event: string;
  rationale: string;
  recommendation: string;
  quality: Option['quality'];
  alternatives: string[];
}
export interface Session {
  schemaVersion: 1;
  scenarioId: string;
  scenarioVersion: string;
  alias: string;
  current: Snapshot;
  history: Decision[];
}
