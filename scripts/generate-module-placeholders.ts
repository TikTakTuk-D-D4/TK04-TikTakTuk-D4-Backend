import { mkdirSync, writeFileSync } from "fs";
import { join } from "path";

type ModuleConfig = {
  folder: string;
  filePrefix: string;
  routeExport: string;
  routePrefix: string;
  serviceFunction: string;
  repositoryFunction: string;
  displayName: string;
};

const modules: ModuleConfig[] = [
  {
    folder: "artists",
    filePrefix: "artists",
    routeExport: "artistRoutes",
    routePrefix: "/artists",
    serviceFunction: "getArtists",
    repositoryFunction: "selectArtists",
    displayName: "Artists",
  },
  {
    folder: "auth",
    filePrefix: "auth",
    routeExport: "authRoutes",
    routePrefix: "/auth",
    serviceFunction: "getAuth",
    repositoryFunction: "selectAuth",
    displayName: "Auth",
  },
  {
    folder: "dashboard",
    filePrefix: "dashboard",
    routeExport: "dashboardRoutes",
    routePrefix: "/dashboard",
    serviceFunction: "getDashboard",
    repositoryFunction: "selectDashboard",
    displayName: "Dashboard",
  },
  {
    folder: "events",
    filePrefix: "events",
    routeExport: "eventRoutes",
    routePrefix: "/events",
    serviceFunction: "getEvents",
    repositoryFunction: "selectEvents",
    displayName: "Events",
  },
  {
    folder: "orders",
    filePrefix: "orders",
    routeExport: "orderRoutes",
    routePrefix: "/orders",
    serviceFunction: "getOrders",
    repositoryFunction: "selectOrders",
    displayName: "Orders",
  },
  {
    folder: "promotions",
    filePrefix: "promotions",
    routeExport: "promotionRoutes",
    routePrefix: "/promotions",
    serviceFunction: "getPromotions",
    repositoryFunction: "selectPromotions",
    displayName: "Promotions",
  },
  {
    folder: "seats",
    filePrefix: "seats",
    routeExport: "seatRoutes",
    routePrefix: "/seats",
    serviceFunction: "getSeats",
    repositoryFunction: "selectSeats",
    displayName: "Seats",
  },
  {
    folder: "ticket-categories",
    filePrefix: "ticket-categories",
    routeExport: "ticketCategoryRoutes",
    routePrefix: "/ticket-categories",
    serviceFunction: "getTicketCategories",
    repositoryFunction: "selectTicketCategories",
    displayName: "Ticket Categories",
  },
  {
    folder: "tickets",
    filePrefix: "tickets",
    routeExport: "ticketRoutes",
    routePrefix: "/tickets",
    serviceFunction: "getTickets",
    repositoryFunction: "selectTickets",
    displayName: "Tickets",
  },
  {
    folder: "venues",
    filePrefix: "venues",
    routeExport: "venueRoutes",
    routePrefix: "/venues",
    serviceFunction: "getVenues",
    repositoryFunction: "selectVenues",
    displayName: "Venues",
  },
];

function routeTemplate(module: ModuleConfig) {
  return `import { Elysia } from "elysia";

export const ${module.routeExport} = new Elysia({ prefix: "${module.routePrefix}" })
  .get("/", () => ({
    success: true,
    message: "${module.displayName} module is ready. TODO: implement GET ${module.routePrefix}",
    data: [],
  }));
`;
}

function serviceTemplate(module: ModuleConfig) {
  return `export async function ${module.serviceFunction}() {
  // TODO: implement in ${module.filePrefix}.repository.ts using raw SQL
  return [];
}
`;
}

function repositoryTemplate(module: ModuleConfig) {
  return `export async function ${module.repositoryFunction}() {
  // TODO: write raw SQL query here
  throw new Error("${module.repositoryFunction} is not implemented yet");
}
`;
}

for (const moduleConfig of modules) {
  const moduleDir = join("src", "modules", moduleConfig.folder);

  mkdirSync(moduleDir, { recursive: true });

  writeFileSync(
    join(moduleDir, `${moduleConfig.filePrefix}.routes.ts`),
    routeTemplate(moduleConfig)
  );

  writeFileSync(
    join(moduleDir, `${moduleConfig.filePrefix}.service.ts`),
    serviceTemplate(moduleConfig)
  );

  writeFileSync(
    join(moduleDir, `${moduleConfig.filePrefix}.repository.ts`),
    repositoryTemplate(moduleConfig)
  );
}

console.log("Generated module placeholders successfully.");