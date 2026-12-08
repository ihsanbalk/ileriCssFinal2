(function () {
  var schemaData = {
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Lecturer Ali Samet Ayvaz",
    "jobTitle": "Lecturer, Vice Director of TSVS, Chair of Machinery and Metal Technologies",
    "affiliation": {
      "@type": "CollegeOrUniversity",
      "name": "Samsun University"
    },
    "email": "mailto:alisamet.ayvaz@samsun.edu.tr",
    "telephone": "+90-362-313-0055",
    "knowsAbout": [
      "Transportation Engineering",
      "Light Rail Systems",
      "Artificial Neural Networks",
      "Urban Mobility Master Planning",
      "University-Industry Consultancy"
    ],
    "sameAs": [
      "https://avesis.samsun.edu.tr/alisamet.ayvaz",
      "https://scholar.google.com/citations?user=53dUmuYAAAAJ&hl=en"
    ]
  };
  var scriptEl = document.createElement("script");
  scriptEl.type = "application/ld+json";
  scriptEl.textContent = JSON.stringify(schemaData);
  document.head.appendChild(scriptEl);
})();
