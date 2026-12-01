import type { TemplateId } from "./content";

export interface KitRoutes {
  gallery: string;
  template: (id: TemplateId) => string;
}

/** Change these two destinations when mounting the collection under a prefix. */
export const kitRoutes: KitRoutes = {
  gallery: "/",
  template: (id) => `/templates/${id}/`,
};
