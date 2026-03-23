// ─── Playground Types ───
// Defines the schema for registering components in the playground.
// Each component declares its props as a simple config — the playground
// auto-generates controls, preview, and code output from this.

import { type ComponentType, type ReactNode } from 'react'

/** A single prop definition */
export type PropDef =
  | { type: 'text'; default: string; label?: string }
  | { type: 'number'; default: number; min?: number; max?: number; step?: number; label?: string }
  | { type: 'boolean'; default: boolean; label?: string }
  | { type: 'select'; options: string[]; default: string; label?: string }
  | { type: 'children'; default: string; label?: string }

/** Registry entry for a component */
export interface ComponentEntry {
  /** Display name */
  name: string
  /** Category for grouping in sidebar */
  category: 'Primitives' | 'Forms' | 'Feedback' | 'Navigation' | 'Data Display' | 'Layout' | 'Marketing' | 'Code'
  /** One-line description */
  description: string
  /** Prop definitions — keys match the component's prop names */
  props: Record<string, PropDef>
  /** The component to render — uses `any` intentionally since this is a runtime registry */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  component: ComponentType<any>
  /** Optional: render a custom preview instead of auto-rendering */
  customRender?: (props: Record<string, unknown>) => ReactNode
  /** Optional: wrapper needed (e.g., for Modal which needs open state) */
  wrapper?: 'modal' | 'drawer' | 'stateful'
}
