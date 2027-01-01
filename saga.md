---
layout: page
title: Saga
description: Chronologische Übersicht aller Vers-Spielberichte (Abendposts)
position: 1
---

{% include post_nav_mode.html mode='category' %}
{% assign saga_posts = site.categories.verse | sort: 'date' %}

{% if saga_posts and saga_posts.size > 0 %}
<ul class="saga-list">
  {% for post in saga_posts %}
  <li class="saga-item">
    <a class="saga-link" href="{{ post.url | relative_url }}">{% include blog/post_title.liquid title=post.title %}</a>
    <span class="saga-meta">{{ post.date | date: "%d.%m.%Y" }}{% if post.session %} · Session {{ post.session | escape }}{% endif %}</span>
  </li>
  {% endfor %}
</ul>
{% else %}
<p><em>Noch keine Saga-Einträge vorhanden.</em></p>
{% endif %}
