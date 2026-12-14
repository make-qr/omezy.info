---
layout: default
title: Random Chat Tips, Openers & Icebreakers
description: >-
  Find opening lines for random chat, choose between text, voice, and video, and turn a shared interest into an easy first question.
permalink: /category/how-to-chat/
full_width: true
page_kind: archive
category_slug: how-to-chat
---

<section class="archive-header">
  <h1>Random chat tips and icebreakers</h1>
  <p class="archive-lead">Choose a chat mode, find something to say first, and use a shared interest to get past the opening hello.</p>
</section>

{% include category-pills.html active='how-to-chat' %}

<section class="home-section archive-listing">
  <div class="post-card-grid">
    {% assign count = 0 %}
    {% for post in site.posts %}
      {% if post.category_slug == 'how-to-chat' %}
        {% include post-card.html post=post %}
        {% assign count = count | plus: 1 %}
      {% endif %}
    {% endfor %}
  </div>
  {% if count == 0 %}
  <p class="archive-empty">No how-to articles yet.</p>
  {% endif %}
</section>
