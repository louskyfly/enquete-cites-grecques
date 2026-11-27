/* ============================================================
   LE MONDE DES CITÉS GRECQUES — décors photo et documents
   Photos libres de droit (voir CREDITS.md) + cartes OpenStreetMap.
   ============================================================ */
(function () {
  'use strict';

  const C = { gold: '#e2b264', night: '#050f16' };
  let seq = 0;

  function svg(w, h, body) {
    const u = 'g' + (++seq) + '_';
    return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${w} ${h}" preserveAspectRatio="xMidYMid meet">${body(u)}</svg>`;
  }

  function photo(src, alt = '', extra = '') {
    return `<div class="photo-scene ${extra}"><img src="${src}" alt="${alt}" draggable="false"><div class="photo-tone"></div>${extra.includes('map') ? '<span class="map-credit">© OpenStreetMap contributors</span>' : ''}</div>`;
  }

  function photoDoc(src, alt = '') {
    return `<div class="photo-doc"><img src="${src}" alt="${alt}" draggable="false"></div>`;
  }

function owl(x, y, s, fill = '#d9c9a8', accent = '#2c2822') {
    return `<g transform="translate(${x} ${y}) scale(${s})">
      <ellipse cx="0" cy="0" rx="26" ry="34" fill="${fill}"/>
      <circle cx="0" cy="-30" r="20" fill="${fill}"/>
      <path d="M-18-44l-4-14 12 8M18-44l4-14-12 8" fill="${fill}"/>
      <circle cx="-8" cy="-32" r="7" fill="${accent}"/><circle cx="8" cy="-32" r="7" fill="${accent}"/>
      <circle cx="-8" cy="-32" r="3" fill="#f4ead6"/><circle cx="8" cy="-32" r="3" fill="#f4ead6"/>
      <path d="M-3-24l3 5 3-5z" fill="${accent}"/>
      <path d="M-26-4c-8 8-8 20 0 26 6-8 7-18 0-26zM26-4c8 8 8 20 0 26-6-8-7-18 0-26z" fill="${accent}" opacity=".55"/>
      <path d="M-10 30l-3 6m6-6 2 6M10 30l3 6m-6-6-2 6" stroke="${accent}" stroke-width="2.5"/>
    </g>`;
  }

function laurel(cx, cy, r, fill = C.gold) {
    let out = `<g fill="${fill}">`;
    for (let side = -1; side <= 1; side += 2) {
      for (let i = 0; i < 9; i++) {
        const a = (-1.15 + i * .15) * side - Math.PI / 2;
        const x = cx + Math.cos(a) * (r - i * r * .035), y = cy + Math.sin(a) * (r - i * r * .035);
        out += `<ellipse cx="${x}" cy="${y}" rx="${r * .16}" ry="${r * .07}" transform="rotate(${(a * 180 / Math.PI) + 90} ${x} ${y})"/>`;
      }
    }
    out += `<path d="M${cx - r * .1} ${cy + r * .95}q${r * .1} ${-r * .35} ${r * .16} ${-r * .5}" stroke="${fill}" stroke-width="${r * .05}" fill="none" stroke-linecap="round"/>`;
    out += `</g>`;
    return out;
  }

function paper(w = 900, h = 620, fill = '#e8dcc2') {
    return `<rect width="${w}" height="${h}" fill="#0a141c"/><rect x="22" y="18" width="${w - 44}" height="${h - 36}" rx="4" fill="${fill}"/><rect x="22" y="18" width="${w - 44}" height="${h - 36}" rx="4" fill="none" stroke="#b7a98f" stroke-width="1" opacity=".7"/>`;
  }

function handText(x, y, text, size = 28, fill = '#2c3a44', rotate = 0) {
    return `<text x="${x}" y="${y}" font-family="'Segoe Print','Bradley Hand','Comic Sans MS',cursive" font-size="${size}" fill="${fill}" transform="rotate(${rotate} ${x} ${y})">${text}</text>`;
  }

  /* ---------- scènes photo ---------- */
  const scenes = {
    title: () => photo('assets/photos/sounion-wide.jpg', 'Temple de Poséidon au cap Sounion'),
    bus: () => photo('assets/maps/route-scene.jpg', 'Carte réelle de la route Montpellier – Ravenne', 'map'),
    ferry: () => photo('assets/photos/ferry.jpg', 'Ferry à Patras'),
    patras: () => photo('assets/photos/patras.jpg', 'Taverne grecque le soir'),
    chambre: () => photo('assets/photos/hotel.jpg', 'Couloir de l’hôtel'),
    delphes: () => photo('assets/photos/delphes.jpg', 'Temple d’Apollon à Delphes'),
    stade: () => photo('assets/photos/stade.jpg', 'Stade antique de Delphes'),
    pythie: () => photo('assets/photos/pythie.jpg', 'Coupe de la Pythie'),
    monnaie: () => photo('assets/photos/coin.jpg', 'Tétradrachme athénien à la chouette'),
    athenes: () => photo('assets/photos/acropole.jpg', 'L’Acropole et le Parthénon'),
    cite: () => photo('assets/photos/athenes-ville.jpg', 'Vue d’Athènes et de l’Acropole'),
    musee: () => photo('assets/photos/musee.jpg', 'Intérieur du musée de l’Acropole'),
    sphinx: () => photo('assets/photos/sphinx.jpg', 'Sphinx du musée de l’Acropole'),
    poseidon: () => photo('assets/photos/poseidon.jpg', 'Bronze de Poséidon'),
    sounion: () => photo('assets/photos/sounion.jpg', 'Temple de Poséidon au coucher du soleil'),
    final: () => photo('assets/photos/sounion.jpg', 'Temple de Poséidon au coucher du soleil')
  };

  /* ---------- documents ---------- */
  const docs = {};

  docs.route = () => photoDoc('assets/maps/route.jpg', 'Carte réelle de la route Montpellier – Ravenne');
  docs.mers = () => photoDoc('assets/maps/mers.jpg', 'Carte réelle des mers traversées');
  docs.patras = () => photoDoc('assets/maps/patras.jpg', 'Carte réelle de Patras et du Péloponnèse');
  docs.sanctuaire = () => photoDoc('assets/photos/delphes.jpg', 'Temple d’Apollon à Delphes');
  docs.jeux = () => photoDoc('assets/photos/stade.jpg', 'Stade antique de Delphes');
  docs.pythie = () => photoDoc('assets/photos/pythie.jpg', 'La Pythie sur une coupe grecque');
  docs.coin = () => photoDoc('assets/photos/coin.jpg', 'Tétradrachme athénien');
  docs.acropole = () => photoDoc('assets/photos/acropole.jpg', 'L’Acropole d’Athènes');
  docs.cite = () => photoDoc('assets/maps/athenes.jpg', 'Carte réelle d’Athènes et du Pirée');
  docs.sphinx = () => photoDoc('assets/photos/sphinx.jpg', 'Sphinx du musée de l’Acropole');
  docs.sounion = () => photoDoc('assets/maps/sounion.jpg', 'Carte réelle de l’Attique et du cap Sounion');
  docs.littoral = () => photoDoc('assets/photos/fishing.jpg', 'Port de pêche grec');

docs.note = () => svg(900, 600, (u) => `
    ${paper(900, 600, '#efe4cf')}
    <g transform="translate(450 70)" fill="#b85c3e"><circle r="9"/><circle r="4" fill="#8f4530"/></g>
    ${handText(120, 190, 'Si vous voulez me retrouver,', 34, '#2c3a44')}
    ${handText(120, 250, 'suivez les dieux.', 34, '#2c3a44')}
    ${handText(120, 340, 'La Grèce vous attend.', 30, '#3a4a44')}
    ${handText(540, 470, '— M. B.', 40, '#8f4530', -6)}
    <g transform="translate(110 420)" opacity=".5">${laurel(0, 0, 52, '#8f8677')}</g>
    <path d="M60 120h780" stroke="#b7a98f" stroke-width="1" opacity=".5"/>
    <rect width="900" height="600" fill="none" stroke="#b7a98f" stroke-width="2" opacity=".4"/>
  `);

docs.papier = () => svg(900, 620, (u) => `
    ${paper(900, 620, '#e8dcc2')}
    <g transform="translate(450 130)">
      <text text-anchor="middle" font-family="Georgia,serif" font-size="96" fill="#2c3a44" letter-spacing="8">ΔΕΛΦΟΙ</text>
      <text text-anchor="middle" y="42" font-family="Arial,sans-serif" font-size="18" fill="#6b5a45" letter-spacing="4">Δ · Ε · Λ · Φ · Ο · Ι</text>
    </g>
    <g font-family="Georgia,serif" fill="#4a3a26">
      <text x="90" y="270" font-size="16" letter-spacing="2">ALPHABET GREC</text>
      <g font-size="22">
        <text x="90" y="310">Α α</text><text x="190" y="310">Β β</text><text x="290" y="310">Γ γ</text><text x="390" y="310">Δ δ</text><text x="490" y="310">Ε ε</text><text x="590" y="310">Ζ ζ</text>
        <text x="90" y="350">Η η</text><text x="190" y="350">Θ θ</text><text x="290" y="350">Ι ι</text><text x="390" y="350">Κ κ</text><text x="490" y="350">Λ λ</text><text x="590" y="350">Μ μ</text>
        <text x="90" y="390">Ν ν</text><text x="190" y="390">Ξ ξ</text><text x="290" y="390">Ο ο</text><text x="390" y="390">Π π</text><text x="490" y="390">Ρ ρ</text><text x="590" y="390">Σ σ</text>
        <text x="90" y="430">Τ τ</text><text x="190" y="430">Υ υ</text><text x="290" y="430">Φ φ</text><text x="390" y="430">Χ χ</text><text x="490" y="430">Ψ ψ</text><text x="590" y="430">Ω ω</text>
      </g>
    </g>
    <g transform="translate(690 460)" opacity=".65">${laurel(0, 0, 54, '#8f8677')}</g>
    <text x="90" y="560" font-family="Arial,sans-serif" font-size="14" fill="#6b5a45">Δ = D · ε = e · λ = l · φ = ph · ο = o · ι = i</text>
    <rect width="900" height="620" fill="none" stroke="#b7a98f" stroke-width="2" opacity=".4"/>
  `);

docs.billet = () => svg(1000, 560, (u) => `
    <rect width="1000" height="560" fill="#0b1318"/>
    <g transform="translate(90 50)">
      <rect width="820" height="460" rx="6" fill="#efe4cf"/>
      <rect x="14" y="14" width="792" height="432" fill="none" stroke="#b7a98f" stroke-width="2"/>
      <rect x="14" y="14" width="792" height="432" fill="none" stroke="#b85c3e" stroke-width="1" stroke-dasharray="2 4" opacity=".5"/>
      <g transform="translate(40 40)">
        <text x="0" y="0" font-family="Georgia,serif" font-size="18" fill="#8f4530" letter-spacing="4">ΕΛΛΗΝΙΚΗ ΔΗΜΟΚΡΑΤΙΑ</text>
        <text x="0" y="34" font-family="Georgia,serif" font-size="15" fill="#6b5a45">ΜΟΥΣΕΙΟ ΑΚΡΟΠΟΛΗΣ · MUSÉE DE L'ACROPOLE</text>
        <text x="0" y="62" font-family="Arial,sans-serif" font-size="13" fill="#6b5a45">ΑΘΗΝΑ · ATHÈNES</text>
      </g>
      <g transform="translate(620 60)">
        ${owl(0, 0, 1.1, '#c9b58f', '#4a3a26')}
      </g>
      <g transform="translate(40 140)">
        <text x="0" y="0" font-family="Arial,sans-serif" font-size="12" fill="#6b5a45" letter-spacing="2">ΕΙΣΙΤΗΡΙΟ · BILLET D'ENTRÉE</text>
        <text x="0" y="42" font-family="Georgia,serif" font-size="34" fill="#2c2822">ΜΟΥΣΕΙΟ ΑΚΡΟΠΟΛΗΣ</text>
        <text x="0" y="72" font-family="Arial,sans-serif" font-size="14" fill="#6b5a45">Musée de l'Acropole · Athènes</text>
      </g>
      <g transform="translate(40 280)" font-family="Arial,sans-serif" fill="#4a3a26" font-size="13">
        <text x="0" y="0">Date : 12 avril 2026</text>
        <text x="0" y="24">Heure : 10 h 30</text>
        <text x="0" y="48">Tarif : 10 €</text>
        <text x="0" y="72">N° 004217</text>
      </g>
      <g transform="translate(470 280)">
        <rect width="120" height="120" fill="none" stroke="#2c2822" stroke-width="2"/>
        <g fill="#2c2822"><rect x="10" y="10" width="30" height="30"/><rect x="80" y="10" width="30" height="30"/><rect x="10" y="80" width="30" height="30"/><rect x="45" y="45" width="30" height="30"/></g>
        <text x="0" y="140" font-family="Arial,sans-serif" font-size="10" fill="#6b5a45">004217</text>
      </g>
      <path d="M600 20v420" stroke="#b7a98f" stroke-width="1" stroke-dasharray="4 6" opacity=".6"/>
      <g transform="translate(650 170)" font-family="Georgia,serif" fill="#8f4530">
        <text x="0" y="0" font-size="14" letter-spacing="2">SUIVEZ LA CHOUETTE</text>
        <path d="M0 20h120" stroke="#8f4530" stroke-width="1" opacity=".5"/>
        <text x="0" y="50" font-size="12" fill="#6b5a45">— M. B.</text>
      </g>
    </g>
    <rect width="1000" height="560" fill="none" stroke="#e2b264" stroke-width="2" opacity=".25"/>
  `);

docs.badge = () => svg(800, 520, (u) => `
    <rect width="800" height="520" fill="#0b1318"/>
    <path d="M400 0v120" stroke="#b85c3e" stroke-width="8"/>
    <g transform="translate(400 300)">
      <rect x="-150" y="-120" width="300" height="240" rx="12" fill="#efe4cf"/>
      <rect x="-138" y="-108" width="276" height="216" rx="8" fill="none" stroke="#b7a98f" stroke-width="2"/>
      <g transform="translate(0 -40)">${owl(0, 0, 1.1, '#c9b58f', '#4a3a26')}</g>
      <text text-anchor="middle" y="50" font-family="Georgia,serif" font-size="26" fill="#2c2822" letter-spacing="2">M. BÉRARD</text>
      <text text-anchor="middle" y="76" font-family="Arial,sans-serif" font-size="14" fill="#8f4530" letter-spacing="4">PROVISEUR · GRÈCE</text>
    </g>
    <text x="400" y="480" text-anchor="middle" font-family="Arial,sans-serif" font-size="16" fill="#bcb09a">Le badge du proviseur, accroché au trident.</text>
    <rect width="800" height="520" fill="none" stroke="#e2b264" stroke-width="2" opacity=".25"/>
  `);

  window.ART = { scenes, docs, C };
})();
