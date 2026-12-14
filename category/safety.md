---
layout: default
title: Random Chat Safety Guides for Adults
description: >-
  Protect your privacy in random text, voice, or video chat. Learn what to check before joining and when to skip, report, or leave a match.
permalink: /category/safety/
full_width: true
page_kind: archive
category_slug: safety
---

<section class="archive-header">
  <h1>Random chat safety guides for adults</h1>
  <p class="archive-lead">Check what you share before joining a match and know how to skip, report, or leave when a conversation crosses a boundary.</p>
</section>

{% include category-pills.html active='safety' %}

<section class="home-section archive-listing">
  <div class="post-card-grid">
    {% assign count = 0 %}
    {% for post in site.posts %}
      {% if post.category_slug == 'safety' %}
        {% include post-card.html post=post %}
        {% assign count = count | plus: 1 %}
      {% endif %}
    {% endfor %}
  </div>
  {% if count == 0 %}
  <p class="archive-empty">No safety articles yet.</p>
  {% endif %}
</section>
