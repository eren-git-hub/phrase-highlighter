// The effect whose figures play on the chat box, '' for none, and where the
// phrase stands, in figure pixels from the box's left edge.
export type Playing = { effect: string; focus: number }

declare module 'claude-code' {
  interface PluginState {
    // A key of its own: `playing` held a bare name in an earlier version.
    'phrase-highlighter': { stage: Playing }
  }
}
