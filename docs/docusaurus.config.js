// @ts-check
const codeTheme = require('./src/theme/prism-dwc-theme');
const { addRelatedPosts } = require('./config/blog-related-posts');
const megaMenus = require('./config/navbar-menus');
const fs = require('fs');
const path = require('path');

/**
 * The release post for a version, such as /blog/whats-new-v26.03 for 26.03 or
 * 26.03.1. Falls back to the GitHub release page while no post has that slug.
 */
function releaseNotesHref(version) {
  const minor = (version.match(/^\d+\.\d+/) || [])[0];
  const fallback = 'https://github.com/webforj/webforj/releases/latest';
  if (!minor) {
    return fallback;
  }
  const slug = `whats-new-v${minor}`;
  const blogDir = path.join(__dirname, 'blog');
  const published = fs.readdirSync(blogDir, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .some((entry) => {
      const dir = path.join(blogDir, entry.name);
      return fs.readdirSync(dir)
        .filter((file) => /\.mdx?$/.test(file))
        .some((file) => fs.readFileSync(path.join(dir, file), 'utf8')
          .split('\n')
          .some((line) => line.trim() === `slug: ${slug}`));
    });
  return published ? `/blog/${slug}` : fallback;
}

/** Resolves the webforJ version, fetching from GitHub if the build version is a SNAPSHOT. */
async function resolveWebforjVersion() {
  const version = process.env.WEBFORJ_VERSION || 'latest';
  if (!version.toLowerCase().includes('snapshot')) {
    return version;
  }

  try {
    const res = await fetch(
      'https://api.github.com/repos/webforj/webforj/releases/latest',
      { headers: { 'User-Agent': 'webforj-docs' }, signal: AbortSignal.timeout(10000) }
    );
    const { tag_name } = await res.json();
    return tag_name ? tag_name.replace(/^v/, '') : version.replace(/-SNAPSHOT$/i, '');
  } catch {
    return version.replace(/-SNAPSHOT$/i, '');
  }
}

/** @returns {Promise<import('@docusaurus/types').Config>} */
module.exports = async function createConfig() {
  const webforjVersion = await resolveWebforjVersion();
  const releaseNotes = releaseNotesHref(webforjVersion);
  // Demo iframes load from the Maven/Jetty server on this port in local dev.
  // Matches the `-Dport=...` Maven flag from PR #754. Production builds use an
  // empty base so the iframe `src` becomes a relative path on the docs domain.
  const webforjPort = process.env.WEBFORJ_PORT || '8080';

  return {
  title: 'webforJ',
  tagline: 'webforJ is the full-stack Java framework for business web apps: you build the whole app, screens included, in Java.',
  url: 'https://docs.webforj.com/',
  baseUrl: '/',
  onBrokenAnchors: 'throw',
  favicon: 'https://docs.webforj.com/icons/icon.png',
  organizationName: 'webforj',
  projectName: 'webforj-docs',
  trailingSlash: false,
  customFields: {
    webforjVersion: `${webforjVersion}`,
    iframeSrcDev: `http://localhost:${webforjPort}`,
    iframeSrcLive: '',
    rawContentBase: 'https://raw.githubusercontent.com/webforj/webforj-documentation/main/',
  },
  i18n: {
    defaultLocale: 'en',
    locales: ['en', 'es', 'de', 'fr', 'nl', 'fi', 'zh'],
    localeConfigs: {
      en: {
        label: 'English',
        direction: 'ltr',
        htmlLang: 'en-US',
      },
      es: {
        label: 'Español',
        direction: 'ltr',
        htmlLang: 'es-ES',
      },
      de: {
        label: 'Deutsch',
        direction: 'ltr',
        htmlLang: 'de-DE',
      },
      fr: {
        label: 'Français',
        direction: 'ltr',
        htmlLang: 'fr-FR',
      },
      nl: {
        label: 'Nederlands',
        direction: 'ltr',
        htmlLang: 'nl-NL',
      },
      fi: {
        label: 'Suomi',
        direction: 'ltr',
        htmlLang: 'fi-FI',
      },
      zh: {
        label: '中文',
        direction: 'ltr',
        htmlLang: 'zh-CN',
      },
    },
  },
  scripts: [
    { src: '/js/dwc-theme-switcher.js', async: false },
    { src: '/js/link-decorator.js' },
    { src: '/js/dwc-doc-components.js', defer: true },
  ],
  headTags: [
    {
      tagName: 'link',
      attributes: {
        rel: 'stylesheet',
        href: 'https://cdn.webforj.com/next/dwc-ui.css',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preconnect',
        href: 'https://fonts.googleapis.com',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'preconnect',
        href: 'https://fonts.gstatic.com',
        crossorigin: 'anonymous',
      },
    },
    {
      tagName: 'link',
      attributes: {
        rel: 'stylesheet',
        href: 'https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;700&display=swap',
      },
    },
    // Bing Webmaster Tools site verification
    {
      tagName: 'meta',
      attributes: {
        name: 'msvalidate.01',
        content: '92CEE5B0729A7EA469214EFDBE02BF09',
      },
    },
  ],
  presets: [
    [
      'classic',
      ({
        docs: {
          sidebarPath: require.resolve('./sidebars.js'),
          editUrl:
            'https://github.com/webforj/webforj-documentation/tree/main/docs/',
        },
        blog: {
          postsPerPage: 12,
          // each post carries up to three related posts (config/blog-related-posts.js)
          processBlogPosts: addRelatedPosts,
        },
        theme: {
          customCss: require.resolve('./src/css/custom.scss'),
        },
        sitemap: {
          lastmod: 'date',
          // tag, author and pagination listings duplicate post content;
          // blog and cookbook are not translated, so their locale copies stay out
          ignorePatterns: [
            '/blog/tags/**',
            '/blog/authors/**',
            '/blog/page/**',
            '/cookbook/tags/**',
            '/*/blog',
            '/*/blog/**',
            '/*/cookbook',
            '/*/cookbook/**',
            // generated reference pages, hidden from search engines
            '/docs/client-components/**',
            '/*/docs/client-components/**',
          ],
        },
        gtag: {
          trackingID: 'G-47SBJTFG20',
          anonymizeIP: true
        },
        googleTagManager: {
          containerId: 'GTM-T9Q2WZ5J',
        },
      }),
    ],
  ],
  plugins: [
    'docusaurus-plugin-sass',
    // videos and latest posts for the "Explore" card in the docs sidebar
    require.resolve('./plugins/explore'),
    [
      '@docusaurus/plugin-content-docs',
      {
        id: 'cookbook',
        path: 'cookbook',
        routeBasePath: 'cookbook',
        sidebarPath: require.resolve('./cookbook-sidebars.js'),
        editUrl: 'https://github.com/webforj/webforj-documentation/edit/main/docs/',
        exclude: ['recipe-template.md', 'README.md'],
      },
    ],
    [
      'docusaurus-plugin-llms',
      {
        generateLLMsTxt: true,
        generateLLMsFullTxt: true,
        generateMarkdownFiles: false,
        docsDir: 'docs',
        excludeImports: true,
        removeDuplicateHeadings: true,
        includeBlog: true,
        title: 'webforJ Documentation',
        description: 'webforJ is the full-stack Java framework for business web apps: you build the whole app, screens included, in Java.',
      },
    ],
    [
      '@docusaurus/plugin-client-redirects',
      {
        redirects: [
          // /docs/oldDoc -> /docs/newDoc
          {
            from: '/blog/authors/webfor-j',
            to: '/blog/authors/webforj',
          },
          {
            from: '/docs/integrations/ai-tooling',
            to: '/docs/ai-tooling',
          },
          {
            from: '/docs/integrations/ai-tooling/mcp',
            to: '/docs/ai-tooling/mcp',
          },
          {
            from: '/docs/integrations/ai-tooling/agent-skills',
            to: '/docs/ai-tooling/agent-skills',
          },
          {
            from: '/docs/installation/docker',
            to: '/docs/introduction/getting-started',
          },
          {
            from: '/docs/intro/getting-started',
            to: '/docs/introduction/getting-started',
          },
          {
            from: '/docs/intro/basics',
            to: '/docs/introduction/basics',
          },
          {
            from: '/docs/integrations/spring/dependency-injection',
            to: '/docs/integrations/spring/routing',
          },
          {
            from: '/docs/integrations/spring/setup',
            to: '/docs/integrations/spring/spring-boot',
          },
          {
            from: '/docs/advanced/deploying-additional-servlets',
            to: '/docs/configuration/deploying-additional-servlets',
          },
          {
            from: '/docs/integrations/spring/spring-devtools',
            to: '/docs/configuration/deploy-reload/spring-devtools'
          },
          {
            from: '/docs/building-ui/composite-components',
            to: '/docs/building-ui/composing-components'
          },
          {
            from: '/docs/configuration/deploy-reload/jrebel',
            to: '/docs/configuration/deploy-reload/hotswap'
          },
          {
            from: '/docs/building-ui/event-options',
            to: '/docs/building-ui/events',
          },
          {
            from: '/docs/configuration/bbj-installation/github-codespaces',
            to: '/docs/configuration/bbj-installation/overview',
          },
          {
            from: '/docs/building-ui/basics',
            to: '/docs/introduction/basics',
          },
          {
            from: '/docs/introduction/mcp',
            to: '/docs/ai-tooling/mcp',
          },
        ],
      },
    ]
  ],
  themes: ['@docusaurus/theme-mermaid'],
  markdown: {
    mermaid: true,
    hooks: {
      onBrokenMarkdownLinks: 'throw',
      onBrokenMarkdownImages: 'throw',
    },
  },
  themeConfig: {
    colorMode: {
      respectPrefersColorScheme: true,
    },
    algolia: {
      appId: '826LUKOV8E',
      apiKey: 'a69d79113b838bfc8490ffb56cef78f2',
      indexName: 'umentation-webforj',
      contextualSearch: true,
      externalUrlRegex: '.*', // disables version filtering
      askAi: {
        assistantId: '0So3Fg39A7WH',
        appId: '826LUKOV8E',
        apiKey: 'a69d79113b838bfc8490ffb56cef78f2',
        indexName: 'umentation-webforj',
      },
    },
    announcementBar: {
      id: `v${webforjVersion}-release`,
      content:
        `We are excited to announce webforJ version ${webforjVersion} is live! Read more about the changes and features&nbsp;<a href=/blog/whats-new-v${webforjVersion}>here.</a>`,
      isCloseable: true,
    },
    image: 'https://docs.webforj.com/img/social-cover.png',
    navbar: {
      style: 'dark',
      logo: {
        alt: 'webforJ Logo',
        src: 'img/webforj.svg',
        // the docs home page
        href: '/',
      },
      items: [
        {
          position: 'left',
          label: `v${webforjVersion}`,
          ...(releaseNotes.startsWith('/')
            ? { to: releaseNotes }
            : { href: releaseNotes, target: '_blank' }),
          id: 'webforj-version-badge',
          title: 'Latest webforJ release'
        },
        // the mega menus, defined in config/navbar-menus.js
        ...megaMenus,
        {
          type: 'search',
          position: 'right',
        },
        {
          // always visible, so readers can reach the team from any page
          label: 'Contact us',
          href: 'https://webforj.com/schedule-discovery/',
          position: 'right',
          className: 'navbar-plain-link',
        },
        {
          position: 'right',
          type: 'html',
          value: `
          <a id="startforj-link" target="_blank" href="https://docs.webforj.com/startforj/" class="navbar__link">Start your app</a>
          `,
        },
        {
          type: 'html',
          position: 'right',
          value: '<div class="separator" aria-hidden></div>',
        },
        {
          type: 'localeDropdown',
          position: 'right',
          className: 'localeDropdown',
        },
      ],
    },
    docs: {
      sidebar: {
        hideable: true,
        autoCollapseCategories: false
      }
    },
    prism: {
      theme: codeTheme,
      darkTheme: codeTheme,
      additionalLanguages: ['java', 'Ini', 'bash', 'powershell', 'groovy', 'scss', 'javascript', 'ruby', 'diff']
    },
  }
};
};
