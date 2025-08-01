interface QueryParamsProps {
  params: Record<string, string>;
}

export function useQueryParams(): QueryParamsProps {
  const queryParams = new URLSearchParams(window.location.href.split('?')[1]);
  const result: Record<string, string> = {};
  for (const [key, value] of queryParams.entries()) {
    result[key] = value;
  }
  return { params: result };
}
