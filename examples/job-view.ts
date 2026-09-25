type Event =
  | { type: "started" }
  | { type: "progress"; percent: number }
  | { type: "completed"; outputId: string }
  | { type: "failed"; message: string };

type JobView =
  | { status: "queued"; percent: 0 }
  | { status: "running"; percent: number }
  | { status: "completed"; outputId: string }
  | { status: "failed"; message: string };

export function reduceJob(view: JobView, event: Event): JobView {
  if (view.status === "completed" || view.status === "failed") return view;
  switch (event.type) {
    case "started": return { status: "running", percent: 0 };
    case "progress": return { status: "running", percent: Math.max(0, Math.min(99, event.percent)) };
    case "completed": return { status: "completed", outputId: event.outputId };
    case "failed": return { status: "failed", message: event.message };
  }
}
