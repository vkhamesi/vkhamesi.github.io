// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-cv",
          title: "cv",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "news-new-preprint-out-on-online-changepoint-detection-via-dynamic-mode-decomposition-tl-dr-introduces-an-online-nonparametric-approach-for-multivariate-time-series-including-non-i-i-d-settings-with-trends-periodicity-or-seasonality",
          title: 'New preprint out on Online Changepoint Detection via Dynamic Mode Decomposition. tl;dr: introduces...',
          description: "",
          section: "News",},{id: "news-our-extended-paper-online-changepoint-detection-in-multivariate-seasonal-time-series-via-dynamic-mode-decomposition-is-now-under-review-at-a-journal-with-refined-methodology-new-theoretical-results-and-a-substantially-broader-evaluation-focused-on-biomedical-signals",
          title: 'Our extended paper, Online Changepoint Detection in Multivariate Seasonal Time Series via Dynamic...',
          description: "",
          section: "News",},{id: "news-new-preprint-out-on-chasm-online-changepoint-detection-in-temporal-and-cross-variable-dependence-tl-dr-formalised-for-vector-autoregressive-processes-detects-changes-through-the-eigenvalues-of-a-recursively-estimated-transition-operator-with-a-multivariate-complex-valued-change-statistic-and-successful-applications-to-image-and-text-data-streams",
          title: 'New preprint out on CHASM: Online Changepoint Detection in Temporal and Cross-Variable Dependence....',
          description: "",
          section: "News",},{id: "news-started-an-internship-at-microsoft-working-on-generative-retrieval-and-exploring-how-language-models-can-be-trained-to-perform-retrieval-over-large-scale-indexes-the-work-investigates-jointly-learning-representation-and-retrieval-in-a-single-model-effectively-compressing-the-retrieval-index-into-the-model-weights-and-reducing-storage-costs",
          title: 'Started an internship at Microsoft, working on generative retrieval and exploring how language...',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%76%69%63%74%6F%72.%6B%68%61%6D%65%73%69%32%31@%69%6D%70%65%72%69%61%6C.%61%63.%75%6B", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/vkhamesi", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/victor-khamesi", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=kPnnvuAAAAAJ", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
