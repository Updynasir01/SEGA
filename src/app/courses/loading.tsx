import { PageContainer } from "@/components/layout/page-container";
import { LoadingState } from "@/components/ui/loading-state";

export default function CoursesLoading() {
  return (
    <PageContainer>
      <LoadingState label="Loading courses" />
    </PageContainer>
  );
}
