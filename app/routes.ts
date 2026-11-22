import {
  type RouteConfig,
  index,
  route,
} from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),

    route("about", "routes/about.tsx"),

    route("projects", "routes/projects.tsx"),

    route(
      "projects/:slug",
      "routes/project.tsx"
    ),

    route(
      "automation",
      "routes/automation.tsx"
    ),

    route(
      "security",
      "routes/security.tsx"
    ),

    route(
      "contact",
      "routes/contact.tsx"
    )
] satisfies RouteConfig;