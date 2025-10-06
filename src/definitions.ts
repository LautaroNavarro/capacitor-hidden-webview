export interface HiddenWebviewPlugin {
  echo(options: { value: string }): Promise<{ value: string }>;
}
