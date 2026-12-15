module.exports = function (eleventyConfig) {
    eleventyConfig.addPassthroughCopy({
        "assets": "assets",
        "style.css": "style.css",
        "favicon.ico": "favicon.ico",
        "favicon.png": "favicon.png",
        "favicon.svg": "favicon.svg",
        "site.webmanifest": "site.webmanifest",
        "robots.txt": "robots.txt",
        "sitemap.xml": "sitemap.xml",
        "google3a352fc73a7bc787.html": "google3a352fc73a7bc787.html"
    });

    return {
        dir: {
            input: ".",
            includes: "_includes",
            output: "_site"
        },
        templateFormats: ["njk"],
        htmlTemplateEngine: "njk",
        markdownTemplateEngine: "njk"
    };
};
