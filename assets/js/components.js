
function articleCard(a){
 const c=categories.find(x=>x.id===a.cat), u=authors.find(x=>x.id===a.author);
 return `<article class="card reveal"><a href="blog-details.html?id=${a.id}"><div class="post-image" style="background-image:url('${a.image}')"></div></a><div class="card-body"><span class="tag">${c?.name||a.cat}</span><h3 class="post-title"><a href="blog-details.html?id=${a.id}">${a.title}</a></h3><p class="muted">${a.excerpt}</p><div class="post-footer"><div class="author-mini"><img class="avatar" src="${u.avatar}" alt="${u.name}"><span>${u.name}</span></div><span class="meta">${a.read}</span></div></div></article>`;
}
function renderArticles(list,el){el.innerHTML=list.map(articleCard).join("")}
function renderCategories(el){el.innerHTML=categories.map(c=>`<a class="card category-card" href="blogs.html?category=${c.id}"><div class="category-icon">${c.icon}</div><h3>${c.name}</h3><p class="muted">${c.desc}</p><span class="meta">${c.count} articles →</span></a>`).join("")}
function renderAuthors(el){el.innerHTML=authors.map(u=>`<div class="card author-card"><img class="avatar" src="${u.avatar}" alt="${u.name}"><h3>${u.name}</h3><div class="meta">${u.role}</div><p class="muted">${u.bio}</p><button class="btn btn-outline btn-sm follow" data-follow>Follow</button></div>`).join("")}
