// app/courses/page.tsx
// app/courses/page.jsx

export default function CoursesPage() {
  return (
    <main style={{ height: '100vh', padding: 0, margin: 0 }}>
      <iframe
        src="https://theyogainstitute.org/courses"
        style={{ width: "100%", height: "99vh", border: "none" }}
        title="External Courses App"
      />
    </main>
  );
}
