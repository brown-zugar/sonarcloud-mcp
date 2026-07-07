export interface SonarIssue {
  key: string;
  rule: string;
  severity: string;
  component: string;
  project: string;
  line?: number;
  message: string;
  status: string;
  resolution?: string;
  creationDate: string;
  updateDate?: string;
  type: string;
}

export interface SonarSearchResponse {
  total: number;
  p: number;
  ps: number;
  paging: {
    pageIndex: number;
    pageSize: number;
    total: number;
  };
  issues: SonarIssue[];
}

export interface FetchAllIssuesParams {
  organization: string;
  componentKeys: string;
  resolved?: string;
  ps?: number;
  baseUrl?: string;
  token?: string;
}

