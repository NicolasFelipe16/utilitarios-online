import { readdirSync, statSync } from "node:fs";
import path from "node:path";

function collectRoutes(currentDir: string, segments: string[] = []): string[] {
  const entries = readdirSync(currentDir, { withFileTypes: true });
  const routes = new Set<string>();

  for (const entry of entries) {
    const absolutePath = path.join(currentDir, entry.name);

    if (entry.isDirectory()) {
      if (
        entry.name.startsWith("_") ||
        entry.name.startsWith("(") ||
        entry.name.startsWith("@") ||
        entry.name === "api"
      ) {
        continue;
      }

      for (const route of collectRoutes(absolutePath, [...segments, entry.name])) {
        routes.add(route);
      }

      continue;
    }

    if (entry.name !== "page.tsx") {
      continue;
    }

    const route = segments.length === 0 ? "/" : `/${segments.join("/")}`;
    routes.add(route);
  }

  return [...routes];
}

export function getAllSiteRoutes() {
  const appDirectory = path.join(process.cwd(), "app");

  if (!statSync(appDirectory).isDirectory()) {
    return ["/"];
  }

  return collectRoutes(appDirectory).sort((left, right) => {
    if (left === "/") {
      return -1;
    }

    if (right === "/") {
      return 1;
    }

    return left.localeCompare(right);
  });
}

