/**
 * Renders structured data into the page.
 *
 * JSON.stringify output is escaped for `<` so a value can never close the
 * script tag early. Nothing here is user input today, but a schema helper that
 * is only safe while every input is a literal is a trap for whoever adds the
 * next one.
 */
export function JsonLd({ schema }: { schema: Record<string, unknown> }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(schema).replace(/</g, "\\u003c"),
      }}
    />
  );
}
