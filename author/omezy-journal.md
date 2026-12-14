---
layout: default
title: About the Omezy Journal Editorial Team
permalink: /author/omezy-journal/
full_width: true
description: Meet the editorial team behind Omezy Journal and browse its guides to conversation, etiquette, and safety for adults in random chat.
---

<section class="archive-header">
  <h1>About Omezy Journal</h1>
  <p class="archive-lead">We write the official how-to and culture guides for Omezy — random text, voice, and video chat for adults.</p>
</section>

<div class="author-card">
  <p>Omezy Journal is the official blog of <a href="{{ site.main_site }}">omezy.net</a>. We cover how to start a conversation, what to share, and how to handle an uncomfortable match.</p>
</div>

<section class="home-section">
  <h2 class="section-title">Articles</h2>
  <div class="post-card-grid">
    {% for post in site.posts %}
      {% include post-card.html post=post %}
    {% endfor %}
  </div>
</section>
