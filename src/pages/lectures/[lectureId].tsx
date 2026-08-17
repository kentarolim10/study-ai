import { useRouter } from "next/router";
import dynamic from "next/dynamic";
import Header from "~/components/ui/Header";
import Layout from "~/components/ui/Layout";
import { Button } from "~/components/ui/Button";
import { api } from "~/utils/api";

const EditorTranscriptClient = dynamic(
  () => import("~/components/lectures/EditorTranscriptClient"),
  { ssr: false }
);

export default function LecturePage() {
  const router = useRouter();
  const lectureId = router.query.lectureId as string;

  const exportMutation = api.lecture.exportMarkdown.useQuery(
    { lectureId },
    { enabled: !!lectureId }
  );

  const handleExport = () => {
    if (!exportMutation.data) return;

    const blob = new Blob([exportMutation.data], { type: "text/markdown" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `lecture-${lectureId}.md`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <Layout>
      <Header />
      <main className="flex flex-col gap-4">
        <div style={{ textAlign: "right" }}>
          <Button
            onClick={handleExport}
            disabled={!exportMutation.data || exportMutation.isLoading}
          >
            {exportMutation.isLoading ? "Loading..." : "Export Markdown"}
          </Button>
        </div>
        <EditorTranscriptClient />
      </main>
    </Layout>
  );
}
