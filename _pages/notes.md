---
layout: page
title: notes
permalink: /notes/
description: Lecture notes and interactive companions.
nav: false # switch to true when the first series is ready to be public
nav_order: 4
---

{% assign series_index = site.notes | where: "series_index", true | sort: "order" %}

{% if series_index.size > 0 %}
<div class="notes-index">
  {% for s in series_index %}
  <div class="card mb-3">
    <div class="card-body">
      <h3 class="card-title"><a href="{{ s.url | relative_url }}">{{ s.title }}</a></h3>
      <p class="card-text">{{ s.description }}</p>
    </div>
  </div>
  {% endfor %}
</div>
{% else %}
<p>Nothing here yet.</p>
{% endif %}
