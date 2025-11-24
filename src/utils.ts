export function parseFlags<T>(args: string[]): T {
  const flags: Record<string, string> = {};

  args.forEach((arg) => {
    if (arg.startsWith("--")) {
      const [key, value] = arg.slice(2).split("=");
      flags[key] = value || "";
    }
  });

  return flags as T;
}
