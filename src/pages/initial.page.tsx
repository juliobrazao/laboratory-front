import { useQueryParams } from '@/hooks/use-query-params';

export default function InitialPage() {
  const { params: queryParams } = useQueryParams();

  console.log(queryParams);

  return <>This is the initial page</>;
}
