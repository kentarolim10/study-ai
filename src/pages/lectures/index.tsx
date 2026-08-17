import { useState } from "react";
import Link from "next/link";
import Header from "~/components/ui/Header";
import Layout from "~/components/ui/Layout";
import { api } from "~/utils/api";

export default function Index() {
  const [query, setQuery] = useState("");
  const { data: allLectures, isLoading } = api.lecture.getAll.useQuery();

  const lectures = query.length >= 2
    ? allLectures?.filter((l) => l.class.toLowerCase().includes(query.toLowerCase()))
    : allLectures;

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <Layout>
      <Header />
      <main>
        <div style={{ marginBottom: "1rem" }}>
          <input
            type="text"
            placeholder="Search lectures by class..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            style={{
              padding: "0.5rem 1rem",
              width: "100%",
              maxWidth: "400px",
              borderRadius: "4px",
              border: "2px solid var(--input)",
              background: "transparent",
              color: "var(--text)",
            }}
          />
        </div>

        <div className="grid grid-cols-4 gap-4">
          {lectures?.map((lecture) => (
            <Link
              className="grid h-32 place-items-center rounded border-2 border-input p-4"
              href={`/lectures/${lecture.id}`}
              key={lecture.id}
            >
              <h2 className="text-xl capitalize">{lecture.class}</h2>
            </Link>
          ))}
        </div>

        {!query && lectures && lectures.length === 0 && (
          <p>No lectures yet. Create one to get started!</p>
        )}
        {query && lectures && lectures.length === 0 && (
          <p>No lectures match &quot;{query}&quot;</p>
        )}
      </main>
    </Layout>
  );
}
