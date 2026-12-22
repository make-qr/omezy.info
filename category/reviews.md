---
layout: default
title: "Random Chat Site Reviews: Safety, Cost & Accounts"
description: >-
  Reviews of random chat sites such as OmeTV, Umingle, Monkey, and Chitchat, covering safety, accounts, moderation, and what costs money.
permalink: /category/reviews/
full_width: true
page_kind: archive
category_slug: reviews
---

<section class="archive-header">
  <h1>Random chat site reviews</h1>
  <p class="archive-lead">What each site asks for, how it is moderated, and what costs money. Based on each service's own pages, with the date we checked. Omezy Journal and Minglezy have the same owner.</p>
</section>

{% include category-pills.html active='reviews' %}

<section class="home-section archive-listing">
  <div class="post-card-grid">
    {% assign count = 0 %}
    {% for post in site.posts %}
      {% if post.category_slug == 'reviews' %}
        {% include post-card.html post=post %}
        {% assign count = count | plus: 1 %}
      {% endif %}
    {% endfor %}
  </div>
  {% if count == 0 %}
  <p class="archive-empty">No reviews yet.</p>
  {% endif %}
</section>
