const { readdirSync } = require("fs");

module.exports = function (eleventyConfig) {
  // --- Passthrough copies ---
  // Static asset folders
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy("css");
  // Sveltia CMS admin panel
  eleventyConfig.addPassthroughCopy("admin");
  eleventyConfig.addPassthroughCopy("llms.txt");

  // All existing root-level HTML pages — Eleventy copies them as-is to _site/
  readdirSync(".")
    .filter((f) => f.endsWith(".html"))
    .forEach((f) => eleventyConfig.addPassthroughCopy(f));

  // --- Blog post collection (sorted newest-first) ---
  eleventyConfig.addCollection("post", (api) =>
    api.getFilteredByTag("post").sort((a, b) => b.date - a.date)
  );

  // --- Date display filter ---
  eleventyConfig.addFilter("dateDisplay", (date) =>
    new Date(date).toLocaleDateString("en-GB", {
      day: "numeric",
      month: "long",
      year: "numeric",
    })
  );

  return {
    // Only process .md and .njk — existing .html pages are passthrough-copied above
    templateFormats: ["md", "njk"],
    markdownTemplateEngine: false,
    htmlTemplateEngine: "njk",
    dir: {
      input: ".",
      output: "_site",
      includes: "_includes",
      layouts: "_includes/layouts",
      data: "_data",
    },
  };
};
