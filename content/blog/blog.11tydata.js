module.exports = {
  layout: "blog-post.njk",
  tags: ["post"],
  permalink: ({ page }) => `/blog/${page.fileSlug}/`,
};
