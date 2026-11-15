export interface ReportScopeLeaf {
  code: string;
  label: string;
}

export interface ReportScopeOption {
  name: string;
  places: ReportScopeLeaf[];
}
