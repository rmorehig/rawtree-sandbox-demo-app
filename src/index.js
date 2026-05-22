export function summarizeSandboxRun(events) {
  return {
    commands: events.filter((event) => event.type === "command").length,
    failures: events.filter((event) => event.status === "failed").length,
    total: events.length
  };
}

if (import.meta.url === `file://${process.argv[1]}`) {
  const summary = summarizeSandboxRun([
    { type: "command", status: "success" },
    { type: "command", status: "success" },
    { type: "metric", status: "success" }
  ]);

  console.log(`Sandbox demo summary: ${summary.commands} commands, ${summary.failures} failures`);
}
