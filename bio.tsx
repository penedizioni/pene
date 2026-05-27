import { createFileRoute } from "@tanstack/react-router";

export const Route = createFileRoute("/bio")({
  head: () => ({
    meta: [
      { title: "Bio — Jaccob Unt" },
      { name: "description", content: "About the illustrator." },
    ],
  }),
  component: Bio,
});

function Bio() {
  return (
    <section className="px-6 md:px-10 py-12 max-w-2xl mx-auto">
      <h1 className="font-display text-4xl md:text-5xl mb-10">Bio</h1>
      <img
        src="https://picsum.photos/seed/jaccob-portrait/640/800"
        alt="Portrait"
        className="w-full md:w-80 mb-8"
      />
      <div className="space-y-5 text-base leading-relaxed">
        <p>
          Jaccob Unt is an illustrator working worldwide since the early 2010s.
          His work spans editorial, books, posters, and the occasional mural.
        </p>
        <p>
          Born in 1990. Currently based nowhere in particular. Clients include
          publishers, magazines, and independent studios.
        </p>
        <p className="font-mono text-sm text-muted-foreground">
          Available for commissions — reach out if you feel like it.
        </p>
      </div>
    </section>
  );
}
