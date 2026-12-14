---
layout: default
title: All Random Chat Guides
description: >-
  Browse all Omezy Journal guides to random chat, including conversation starters, safety checklists, anonymous chat etiquette, and language practice.
permalink: /posts/
full_width: true
page_kind: archive
---

<section class="archive-header">
  <h1>All random chat guides</h1>
  <p class="archive-lead">Find a first line, protect your privacy, or get ideas for your next conversation by text, voice, or video.</p>
</section>

{% include category-pills.html active='all' %}

<section class="home-section archive-listing">
  <div class="post-card-grid">
    {% for post in site.posts %}
      {% include post-card.html post=post %}
    {% endfor %}
  </div>
  {% if site.posts.size == 0 %}
  <p class="archive-empty">No articles yet.</p>
  {% endif %}
</section>
