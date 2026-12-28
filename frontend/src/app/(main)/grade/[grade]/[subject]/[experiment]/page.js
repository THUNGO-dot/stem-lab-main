import { notFound } from "next/navigation";
import AuthGuard from "@/components/AuthGuard";
import LessonDetailView from "@/components/grade/LessonDetailView";
import ScrollToTopButton from "@/components/ScrollToTopButton";
import {
  getAllGradeExperimentParams,
  getGradeExperimentData,
} from "@/constants/gradeCatalog";

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllGradeExperimentParams();
}

export async function generateMetadata({ params }) {
  const { grade, subject: subjectSlug, experiment: experimentId } = await params;
  const data = getGradeExperimentData(grade, subjectSlug, experimentId);
  if (!data) return { title: `Lớp ${grade} | STEM Lab` };

  return {
    title: `${data.experiment.title} | ${data.subject.shortLabel} | STEM Lab`,
    description: data.experiment.description,
  };
}

export default async function ExperimentLessonPage({ params }) {
  const { grade, subject: subjectSlug, experiment: experimentId } = await params;
  const data = getGradeExperimentData(grade, subjectSlug, experimentId);
  if (!data) notFound();

  return (
    <AuthGuard
      fallbackHref={`/lop-${grade}`}
      fallbackLabel={`Quay lại Chọn môn học Lớp ${grade}`}
    >
      <LessonDetailView
        grade={grade}
        subject={data.subject}
        branches={data.branches}
        experiments={data.experiments}
        experiment={data.experiment}
      />
      <ScrollToTopButton />
    </AuthGuard>
  );
}
