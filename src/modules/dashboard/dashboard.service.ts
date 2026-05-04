import { selectDashboardSummary } from "./dashboard.repository";

export async function getDashboardSummary() {
  return selectDashboardSummary();
}
