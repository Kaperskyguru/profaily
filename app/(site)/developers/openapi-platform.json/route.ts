import spec from "@/content/api/openapi-platform.json";

/** The Platform API's OpenAPI file, for partners. The ordinary one is served live by the API itself. */
export const dynamic = "force-static";

export function GET() {
  return Response.json(spec, { headers: { "Cache-Control": "public, max-age=3600" } });
}
