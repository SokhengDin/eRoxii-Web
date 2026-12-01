import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name:             "eRoxii",
    short_name:       "eRoxii",
    description:      "Smart parking, truck monitoring and solar monitoring in Cambodia",
    start_url:        "/",
    display:          "browser",
    background_color: "#ffffff",
    theme_color:      "#0f1e3d",
    icons:            [{ src: "/logo.png", sizes: "any", type: "image/png" }],
  };
}
