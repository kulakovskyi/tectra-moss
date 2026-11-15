import { OrgPerson } from '../dto/org-chart.dto';
import { SalesRegion } from '../dto/sales-region.enum';
import { SalesRole } from '../dto/sales-role.enum';

function person(
  id: string,
  name: string | null,
  role: SalesRole,
  region: SalesRegion,
  quotaAttainment: number | null,
  reports: OrgPerson[] = [],
): OrgPerson {
  return { id, name, role, region, quotaAttainment, reports };
}

export function createOrgChartFixtures(): OrgPerson[] {
  const { AccountExecutive: ae, SalesDevelopment: sdr, TeamLead: lead } = SalesRole;
  const { NorthAmerica: na, Europe: eu, AsiaPacific: apac } = SalesRegion;
  return [
    person('user-1', 'Olivia Hart', SalesRole.VpSales, SalesRegion.Global, 103, [
      person('user-2', 'Daniel Reyes', SalesRole.RegionalHead, na, 108, [
        person('rep-na-1', 'Marcus Lee', lead, na, 111, [
          person('rep-na-2', 'Sofia Alvarez', ae, na, 124),
          person('rep-na-3', 'Ethan Brooks', ae, na, 96),
          person('rep-na-4', 'Grace Kim', sdr, na, 104),
        ]),
        person('rep-na-5', 'Hannah Cole', lead, na, 92, [
          person('rep-na-6', 'Ryan Patel', ae, na, 87),
          person('open-na-1', null, ae, na, null),
        ]),
      ]),
      person('user-3', 'Priya Nair', SalesRole.RegionalHead, eu, 105, [
        person('rep-eu-1', 'Lukas Weber', lead, eu, 109, [
          person('rep-eu-2', 'Anna Kowalska', ae, eu, 118),
          person('rep-eu-3', 'Matteo Rossi', ae, eu, 91),
        ]),
        person('rep-eu-4', 'Oksana Melnyk', lead, eu, 102, [
          person('rep-eu-5', 'Jonas Berg', sdr, eu, 99),
          person('rep-eu-6', 'Chloe Martin', ae, eu, 108),
        ]),
      ]),
      person('user-4', 'Tom Becker', SalesRole.RegionalHead, apac, 94, [
        person('rep-ap-1', 'Kenji Sato', lead, apac, 97, [
          person('rep-ap-2', 'Aisha Rahman', ae, apac, 101),
          person('rep-ap-3', 'Liam Walsh', ae, apac, 79),
          person('open-ap-1', null, sdr, apac, null),
        ]),
      ]),
    ]),
  ];
}
