import { FetchAllIssuesParams, SonarIssue, SonarSearchResponse } from "../models/sonar.model.js";

export async function fetchAllIssues(params: FetchAllIssuesParams): Promise<SonarIssue[]> {
  const {
    organization,
    componentKeys,
    resolved = "false",
    ps = 500,
    baseUrl = "https://sonarcloud.io",
    token = process.env.SONAR_CLOUD_PAT,
  } = params;

  const allIssues: SonarIssue[] = [];
  let pageIndex = 1;
  let total = 0;

  const headers: Record<string, string> = {
    Accept: "application/json",
  };
  if (token) {
    headers["Authorization"] = `Bearer ${token}`;
  }

  do {
    const url = new URL(`${baseUrl}/api/issues/search`);
    url.searchParams.set("organization", organization);
    url.searchParams.set("componentKeys", componentKeys);
    url.searchParams.set("resolved", resolved);
    url.searchParams.set("ps", String(ps));
    url.searchParams.set("p", String(pageIndex));

    const response = await fetch(url.toString(), { headers });

    if (!response.ok) {
      throw new Error(`SonarQube API error: ${response.status} ${response.statusText}`);
    }

    const data: SonarSearchResponse = await response.json();
    allIssues.push(...data.issues);

    total = data.paging.total;
    pageIndex++;
  } while (allIssues.length < total);

  return allIssues;
}
