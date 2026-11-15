import { OrgChartSummary, OrgPerson } from '../dto/org-chart.dto';
import { SalesRegion } from '../dto/sales-region.enum';
import { SalesRole } from '../dto/sales-role.enum';

export function orgPeopleInRegion(
  people: readonly OrgPerson[],
  region: SalesRegion | null,
): OrgPerson[] {
  return people
    .filter((person) => !region || person.region === region || person.region === SalesRegion.Global)
    .map((person) => ({ ...person, reports: orgPeopleInRegion(person.reports, region) }));
}

export function orgChartSummary(people: readonly OrgPerson[]): OrgChartSummary {
  const all: OrgPerson[] = [];
  const walk = (list: readonly OrgPerson[]) =>
    list.forEach((person) => {
      all.push(person);
      walk(person.reports);
    });
  walk(people);
  const filled = all.filter((person) => person.name !== null);
  return {
    headcount: filled.length,
    leads: filled.filter((person) => person.reports.length > 0).length,
    reps: filled.filter(
      (person) =>
        person.role === SalesRole.AccountExecutive || person.role === SalesRole.SalesDevelopment,
    ).length,
    openRoles: all.length - filled.length,
  };
}
