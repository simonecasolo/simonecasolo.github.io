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
          description: "publications by categories in reversed chronological order.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "Selected applied and research projects in industrial AI, condition monitoring, and scientific machine learning.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-notes",
          title: "notes",
          description: "Lecture notes and interactive companions.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/notes/";
          },
        },{id: "nav-repositories",
          title: "repositories",
          description: "Edit the `_data/repositories.yml` and change the `github_users` and `github_repos` lists to include your own GitHub profile and repositories.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/repositories/";
          },
        },{id: "post-a-post-with-plotly-js",
        
          title: "a post with plotly.js",
        
        description: "this is what included plotly.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2025/plotly/";
          
        },
      },{id: "post-a-post-with-image-galleries",
        
          title: "a post with image galleries",
        
        description: "this is what included image galleries could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/photo-gallery/";
          
        },
      },{id: "post-a-post-with-tabs",
        
          title: "a post with tabs",
        
        description: "this is what included tabs in a post could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/tabs/";
          
        },
      },{id: "post-a-post-with-typograms",
        
          title: "a post with typograms",
        
        description: "this is what included typograms code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/typograms/";
          
        },
      },{id: "post-a-post-that-can-be-cited",
        
          title: "a post that can be cited",
        
        description: "this is what a post that can be cited looks like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/post-citation/";
          
        },
      },{id: "post-a-post-with-pseudo-code",
        
          title: "a post with pseudo code",
        
        description: "this is what included pseudo code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/pseudocode/";
          
        },
      },{id: "post-a-post-with-code-diff",
        
          title: "a post with code diff",
        
        description: "this is how you can display code diffs",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/code-diff/";
          
        },
      },{id: "post-a-post-with-advanced-image-components",
        
          title: "a post with advanced image components",
        
        description: "this is what advanced image components could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/advanced-images/";
          
        },
      },{id: "post-a-post-with-vega-lite",
        
          title: "a post with vega lite",
        
        description: "this is what included vega lite code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/vega-lite/";
          
        },
      },{id: "post-a-post-with-geojson",
        
          title: "a post with geojson",
        
        description: "this is what included geojson code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/geojson-map/";
          
        },
      },{id: "post-a-post-with-echarts",
        
          title: "a post with echarts",
        
        description: "this is what included echarts code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/echarts/";
          
        },
      },{id: "post-a-post-with-chart-js",
        
          title: "a post with chart.js",
        
        description: "this is what included chart.js code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2024/chartjs/";
          
        },
      },{id: "post-a-post-with-tikzjax",
        
          title: "a post with TikZJax",
        
        description: "this is what included TikZ code could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tikzjax/";
          
        },
      },{id: "post-a-post-with-bibliography",
        
          title: "a post with bibliography",
        
        description: "an example of a blog post with bibliography",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/post-bibliography/";
          
        },
      },{id: "post-a-post-with-jupyter-notebook",
        
          title: "a post with jupyter notebook",
        
        description: "an example of a blog post with jupyter notebook",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/jupyter-notebook/";
          
        },
      },{id: "post-a-post-with-custom-blockquotes",
        
          title: "a post with custom blockquotes",
        
        description: "an example of a blog post with custom blockquotes",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/custom-blockquotes/";
          
        },
      },{id: "post-a-post-with-table-of-contents-on-a-sidebar",
        
          title: "a post with table of contents on a sidebar",
        
        description: "an example of a blog post with table of contents on a sidebar",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/sidebar-table-of-contents/";
          
        },
      },{id: "post-a-post-with-audios",
        
          title: "a post with audios",
        
        description: "this is what included audios could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/audios/";
          
        },
      },{id: "post-a-post-with-videos",
        
          title: "a post with videos",
        
        description: "this is what included videos could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/videos/";
          
        },
      },{id: "post-displaying-beautiful-tables-with-bootstrap-tables",
        
          title: "displaying beautiful tables with Bootstrap Tables",
        
        description: "an example of how to use Bootstrap Tables",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/tables/";
          
        },
      },{id: "post-a-post-with-table-of-contents",
        
          title: "a post with table of contents",
        
        description: "an example of a blog post with table of contents",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2023/table-of-contents/";
          
        },
      },{id: "post-a-post-with-giscus-comments",
        
          title: "a post with giscus comments",
        
        description: "an example of a blog post with giscus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2022/giscus-comments/";
          
        },
      },{id: "post-a-post-with-redirect",
        
          title: "a post with redirect",
        
        description: "you can also redirect to assets like pdf",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/assets/pdf/example_pdf.pdf";
          
        },
      },{id: "post-a-post-with-diagrams",
        
          title: "a post with diagrams",
        
        description: "an example of a blog post with diagrams",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/diagrams/";
          
        },
      },{id: "post-a-distill-style-blog-post",
        
          title: "a distill-style blog post",
        
        description: "an example of a distill-style blog post and main elements",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2021/distill/";
          
        },
      },{id: "post-a-post-with-twitter",
        
          title: "a post with twitter",
        
        description: "an example of a blog post with twitter",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2020/twitter/";
          
        },
      },{id: "post-a-post-with-disqus-comments",
        
          title: "a post with disqus comments",
        
        description: "an example of a blog post with disqus comments",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/disqus-comments/";
          
        },
      },{id: "post-a-post-with-math",
        
          title: "a post with math",
        
        description: "an example of a blog post with some math",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/math/";
          
        },
      },{id: "post-a-post-with-code",
        
          title: "a post with code",
        
        description: "an example of a blog post with some code",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/code/";
          
        },
      },{id: "post-a-post-with-images",
        
          title: "a post with images",
        
        description: "this is what included images could look like",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/images/";
          
        },
      },{id: "post-a-post-with-formatting-and-links",
        
          title: "a post with formatting and links",
        
        description: "march &amp; april, looking forward to summer",
        section: "Posts",
        handler: () => {
          
            window.location.href = "/blog/2015/formatting-and-links/";
          
        },
      },{id: "books-the-godfather",
          title: 'The Godfather',
          description: "",
          section: "Books",handler: () => {
              window.location.href = "/books/the_godfather/";
            },},{id: "news-a-simple-inline-announcement",
          title: 'A simple inline announcement.',
          description: "",
          section: "News",},{id: "news-a-long-announcement-with-details",
          title: 'A long announcement with details',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2/";
            },},{id: "news-a-simple-inline-announcement-with-markdown-emoji-sparkles-smile",
          title: 'A simple inline announcement with Markdown emoji! :sparkles: :smile:',
          description: "",
          section: "News",},{id: "notes-appendix-a-mathematical-foundations-of-lévy-processes",
          title: 'Appendix A: Mathematical Foundations of Lévy Processes',
          description: "Optional mathematical notes for L5.1, characteristic functions and infinite divisibility, the formal Lévy–Khintchine theorem and its integrability condition, the Lévy–Itô decomposition and compensation, and finite versus infinite variation.",
          section: "Notes",handler: () => {
              window.location.href = "/notes/fouling/appendix-a/";
            },},{id: "notes-appendix-b-subordinators-and-distributional-properties",
          title: 'Appendix B: Subordinators and Distributional Properties',
          description: "Optional mathematical notes for L5.2, the characterisation of subordinators, Bernstein functions, exact triplets and Laplace exponents of the common families, the compound Poisson approximation of infinite-activity processes, and further reading.",
          section: "Notes",handler: () => {
              window.location.href = "/notes/fouling/appendix-b/";
            },},{id: "notes-",
          title: '',
          description: "",
          section: "Notes",handler: () => {
              window.location.href = "/notes/fouling/frontier/";
            },},{id: "notes-heat-exchanger-fouling",
          title: 'Heat Exchanger Fouling',
          description: "A six-session graduate series, from the fouling resistance to stochastic fouling models.",
          section: "Notes",handler: () => {
              window.location.href = "/notes/fouling/";
            },},{id: "notes-l1-2-what-the-fouling-resistance-can-and-cannot-tell-us",
          title: 'L1.2 What the Fouling Resistance Can and Cannot Tell Us',
          description: "Reference states and the apparent fouling resistance, deposit thickness, conductivity and ageing, negative resistances, pressure drop, and the Unit A record.",
          section: "Notes",handler: () => {
              window.location.href = "/notes/fouling/l1-2/";
            },},{id: "notes-l1-1-fouling-resistance-and-heat-exchanger-performance",
          title: 'L1.1 Fouling Resistance and Heat-Exchanger Performance',
          description: "LMTD and effectiveness–NTU, the resistance stack, the fouling Biot number, TEMA allowances as design Biot numbers, and the two Biot numbers.",
          section: "Notes",handler: () => {
              window.location.href = "/notes/fouling/l1/";
            },},{id: "notes-l2-2-induction-ageing-and-mechanistic-ambiguity",
          title: 'L2.2 Induction, Ageing and Mechanistic Ambiguity',
          description: "Induction as a stochastic process, continuous and intermittent removal, deposit ageing and evolving conductivity, and why different models fit the same resistance trajectory.",
          section: "Notes",handler: () => {
              window.location.href = "/notes/fouling/l2-2/";
            },},{id: "notes-l2-1-fouling-mechanisms-and-the-physics-of-deposition",
          title: 'L2.1 Fouling Mechanisms and the Physics of Deposition',
          description: "Epstein&#39;s matrix, the five mechanisms, transport and attachment control, removal, and the evidence needed to identify a mechanism in operating equipment.",
          section: "Notes",handler: () => {
              window.location.href = "/notes/fouling/l2/";
            },},{id: "notes-l3-2-threshold-fouling-models-and-operating-condition-dependence",
          title: 'L3.2 Threshold Fouling Models and Operating-Condition Dependence',
          description: "The Ebert–Panchal threshold model, the threshold condition and temperature, the film-temperature/velocity operating map, and engineering trade-offs and limits of transferability.",
          section: "Notes",handler: () => {
              window.location.href = "/notes/fouling/l3-2/";
            },},{id: "notes-l3-1-deposition-removal-balances-and-classical-fouling-laws",
          title: 'L3.1 Deposition–Removal Balances and Classical Fouling Laws',
          description: "From the mass balance to the resistance-rate equation, the four canonical curves, the Kern–Seaton model and its asymptote, and what an asymptotic curve can and cannot identify.",
          section: "Notes",handler: () => {
              window.location.href = "/notes/fouling/l3/";
            },},{id: "notes-l4-2-parameter-estimation-identifiability-and-model-uncertainty",
          title: 'L4.2 Parameter Estimation, Identifiability and Model Uncertainty',
          description: "Fitting a fouling model to observations, optimisation difficulties, structural and practical identifiability, the Arrhenius compensation effect, temperature range and parameter uncertainty, reparameterisation, and extrapolation.",
          section: "Notes",handler: () => {
              window.location.href = "/notes/fouling/l4-2/";
            },},{id: "notes-l4-1-thermo-hydraulic-fouling-analysis-and-condition-monitoring",
          title: 'L4.1 Thermo-Hydraulic Fouling Analysis and Condition Monitoring',
          description: "What thermal and hydraulic measurements reveal about a deposit, separating thickness from conductivity, thermo-hydraulic coupling, lumped versus distributed models, and monitoring from plant measurements.",
          section: "Notes",handler: () => {
              window.location.href = "/notes/fouling/l4/";
            },},{id: "notes-l5-2-subordinators-and-stochastic-degradation-models",
          title: 'L5.2 Subordinators and Stochastic Degradation Models',
          description: "Why monotone deposition requires a subordinator, Laplace exponents and Bernstein functions, the compound Poisson, gamma, inverse Gaussian and tempered stable families, moment matching, first passage to a cleaning threshold, and measurement noise.",
          section: "Notes",handler: () => {
              window.location.href = "/notes/fouling/l5-2/";
            },},{id: "notes-l5-1-from-random-deposition-events-to-lévy-processes",
          title: 'L5.1 From Random Deposition Events to Lévy Processes',
          description: "Why a deterministic trajectory is not enough, compound Poisson deposition, independent and stationary increments, infinite divisibility, Lévy measures, the Lévy–Khintchine representation and the Lévy–Itô decomposition.",
          section: "Notes",handler: () => {
              window.location.href = "/notes/fouling/l5/";
            },},{id: "notes-l6-2-condition-based-maintenance-and-fouling-mitigation",
          title: 'L6.2 Condition-Based Maintenance and Fouling Mitigation',
          description: "First passage and remaining useful life, state estimation, maintenance records, cleaning as a decision under uncertainty, fouling economics, mitigation and cleaning technology, and networks.",
          section: "Notes",handler: () => {
              window.location.href = "/notes/fouling/l6-2/";
            },},{id: "notes-l6-1-stochastic-fouling-and-mechanism-identifiability",
          title: 'L6.1 Stochastic Fouling and Mechanism Identifiability',
          description: "The stochastic deposition–removal model, the first-moment identity, identical means from different mechanisms, variance and skewness signatures, measurement noise, and practical observability.",
          section: "Notes",handler: () => {
              window.location.href = "/notes/fouling/l6/";
            },},{id: "projects-heat-exchangers-fouling-theory",
          title: 'Heat Exchangers Fouling Theory',
          description: "A stochastic fouling theory for heat exchangers - why one asymptotic fouling curve can hide different removal mechanisms.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/0_fouling_theory/";
            },},{id: "projects-topological-data-analysis-for-industrial-condition-monitoring",
          title: 'Topological data analysis for industrial condition monitoring',
          description: "Condition based monitoring for process and equipment health via topology-derived indicators.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_tda/";
            },},{id: "projects-bayesian-amortized-inference-for-industrial-processes",
          title: 'Bayesian Amortized Inference for Industrial Processes',
          description: "Simulation-based Bayesian inference for fast uncertainty-aware parameters estimation in industrial process models.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_bayesian_amortized_inference/";
            },},{id: "projects-cloud-based-hybrid-virtual-flow-metering-offshore-gas-field",
          title: 'Cloud-based hybrid virtual flow metering (offshore gas field)',
          description: "Hybrid physics–data virtual flow metering in the cloud for water production monitoring offshore.",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_vfm_hybrid/";
            },},{id: "teachings-data-science-fundamentals",
          title: 'Data Science Fundamentals',
          description: "This course covers the foundational aspects of data science, including data collection, cleaning, analysis, and visualization. Students will learn practical skills for working with real-world datasets.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/data-science-fundamentals/";
            },},{id: "teachings-introduction-to-machine-learning",
          title: 'Introduction to Machine Learning',
          description: "This course provides an introduction to machine learning concepts, algorithms, and applications. Students will learn about supervised and unsupervised learning, model evaluation, and practical implementations.",
          section: "Teachings",handler: () => {
              window.location.href = "/teachings/introduction-to-machine-learning/";
            },},{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/simonecasolo", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/simone-casolo-6468a324", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=l9E9Zs4AAAAJ", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0003-2945-8931", "_blank");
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
