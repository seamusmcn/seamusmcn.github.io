const NAV_LINKS = [
    { name: "Home",     href: "/index.html"},
    { name: "Research",     href: "/templates/research/3d-herschel.html"},
    { name: "Personal Projects",     href: "/templates/projects/projects_main.html"},
    // { name: "Music",     href: "/templates/research/3d-herschel.html"},
];

const ul = document.getElementById("navigation_list");
ul.innerHTML = NAV_LINKS.map(l => {
  const active = location.pathname === l.href ? ' class="active"' : '';
  return `<li><a href="${l.href}"${active}>${l.name}</a></li>`;
}).join("");