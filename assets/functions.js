        var PLAT = ["PC", "PlayStation", "Xbox", "Nintendo Switch", "Mobiel"], GEN = ["Actie", "Avontuur", "Racing", "Rollenspel", "Simulatie", "Strategie", "Puzzel", "Sport"], STAT = ["In bezit", "Speelt nu", "Uitgespeeld", "Wishlist"];
        var games = [], nextId = 1, filt = { q: "", p: "", g: "", s: "", r: "", sort: "naam" }, draft = null;
        function load() {
            try { var d = localStorage.getItem("gs_games"); if (d) { games = JSON.parse(d); nextId = games.reduce(function (m, x) { return Math.max(m, x.id) }, 0) + 1; return } } catch (e) { }
            games = [{ id: 1, naam: "God of War", afbeelding_url: "", platform: "PlayStation", genre: "Actie", releasejaar: 2018, status: "In bezit", rating: 5, notitie: "", aangeraden_door: "" },
            { id: 2, naam: "Hollow Knight", afbeelding_url: "", platform: "PC", genre: "Avontuur", releasejaar: 2017, status: "Speelt nu", rating: 4, notitie: "Moeilijk maar mooi.", aangeraden_door: "Sam" },
            { id: 3, naam: "Stardew Valley", afbeelding_url: "", platform: "PC", genre: "Simulatie", releasejaar: 2016, status: "Uitgespeeld", rating: 5, notitie: "", aangeraden_door: "" }]; nextId = 4
        }
        function save() { try { localStorage.setItem("gs_games", JSON.stringify(games)) } catch (e) { } }
        function esc(s) { return String(s == null ? "" : s).replace(/[&<>"]/g, function (c) { return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c] }) }
        function stars(n) { return "★".repeat(n) + "☆".repeat(5 - n) }
        function img(g, big) { return g.afbeelding_url ? '<img class="th" src="' + esc(g.afbeelding_url) + '" alt="">' : '<div class="th">🎮</div>' }
        function toast(t, m, k) { var e = document.createElement("div"); e.className = "toast " + (k || ""); e.innerHTML = "<b>" + esc(t) + "</b>" + esc(m); document.getElementById("toasts").appendChild(e); setTimeout(function () { e.remove() }, 4000); e.onclick = function () { e.remove() } }
        function opts(a, sel, ph) { return (ph ? '<option value="">' + ph + "</option>" : "") + a.map(function (x) { return "<option" + (String(x) === String(sel) ? " selected" : "") + ">" + esc(x) + "</option>" }).join("") }
        function go(h) { location.hash = h }
        function route() {
            var h = location.hash.slice(1) || "games", m = h.match(/^(bekijken|bewerken)-(\d+)$/);
            document.getElementById("n-games").className = h === "over-ons" ? "" : "on"; document.getElementById("n-over").className = h === "over-ons" ? "on" : "";
            if (h === "toevoegen") form(null); else if (m) { var g = games.filter(function (x) { return x.id == m[2] })[0]; if (!g) return go("games"); m[1] === "bekijken" ? view(g) : form(g) }
            else if (h === "over-ons") about(); else list(); window.scrollTo(0, 0)
        }
        function list() {
            var app = document.getElementById("app");
            app.innerHTML = '<div class="top"><div><h1>Games</h1><p class="sub" style="margin:0">Je persoonlijke gameoverzicht</p></div><a class="btn p" href="#toevoegen">+ Game toevoegen</a></div>' +
                '<div class="filters"><div><label>Zoeken</label><input id="q" placeholder="Zoek een game…" value="' + esc(filt.q) + '"></div>' +
                '<div><label>Platform</label><select id="p">' + opts(PLAT, filt.p, "Alle platforms") + '</select></div>' +
                '<div><label>Genre</label><select id="g">' + opts(GEN, filt.g, "Alle genres") + '</select></div>' +
                '<div><label>Status</label><select id="s">' + opts(STAT, filt.s, "Alle statussen") + '</select></div>' +
                '<div><label>Beoordeling</label><select id="r"><option value="">Alle scores</option>' + [5, 4, 3, 2, 1].map(function (n) { return '<option value="' + n + '"' + (filt.r == n ? " selected" : "") + ">" + n + " ★</option>" }).join("") + '</select></div>' +
                '<div><label>Sorteren</label><select id="so">' + [["naam", "Naam"], ["rating", "Rating"], ["releasejaar", "Releasejaar"]].map(function (o) { return '<option value="' + o[0] + '"' + (filt.sort === o[0] ? " selected" : "") + ">" + o[1] + "</option>" }).join("") + '</select></div></div><div id="tb"></div>';
            var map = { q: "q", p: "p", g: "g", s: "s", r: "r", so: "sort" };
            Object.keys(map).forEach(function (id) { var el = document.getElementById(id); el.oninput = function () { filt[map[id]] = el.value; rows() } }); rows()
        }
        function rows() {
            var f = filt, q = f.q.toLowerCase();
            var r = games.filter(function (g) { return (!q || g.naam.toLowerCase().indexOf(q) > -1) && (!f.p || g.platform === f.p) && (!f.g || g.genre === f.g) && (!f.s || g.status === f.s) && (!f.r || g.rating == f.r) });
            r.sort(function (a, b) { return f.sort === "naam" ? a.naam.localeCompare(b.naam) : f.sort === "rating" ? b.rating - a.rating : b.releasejaar - a.releasejaar });
            var h = r.length ? '<div class="tw"><table><tr><th>Afbeelding</th><th>Naam</th><th>Platform</th><th>Status</th><th>Rating</th><th>Acties</th></tr>' + r.map(function (g) {
                return "<tr><td>" + img(g) + "</td><td><b>" + esc(g.naam) + '</b><br><span class="sub" style="margin:0;font-size:.8rem">' + esc(g.genre) + " · " + g.releasejaar + "</span></td><td>" + esc(g.platform) + '</td><td><span class="tag">' + esc(g.status) + '</span></td><td class="star">' + stars(g.rating) + '</td><td><div class="acts"><a class="btn s" href="#bekijken-' + g.id + '">Bekijken</a><a class="btn s" href="#bewerken-' + g.id + '">Bewerken</a><button class="btn s" onclick="ask(' + g.id + ')">Verwijderen</button></div></td></tr>'
            }).join("") + "</table></div>" : '<div class="card empty">Geen games gevonden.</div>';
            document.getElementById("tb").innerHTML = h
        }
        function view(g) { document.getElementById("app").innerHTML = '<a href="#games">← Terug naar overzicht</a><div class="card detail" style="margin-top:12px">' + img(g) + "<div><h1>" + esc(g.naam) + '</h1><div class="star" style="font-size:1.3rem">' + stars(g.rating) + " (" + g.rating + "/5)</div><dl><dt>Platform</dt><dd>" + esc(g.platform) + "</dd><dt>Genre</dt><dd>" + esc(g.genre) + "</dd><dt>Releasejaar</dt><dd>" + g.releasejaar + "</dd><dt>Status</dt><dd>" + esc(g.status) + "</dd><dt>Notitie</dt><dd>" + (esc(g.notitie) || "–") + "</dd><dt>Aangeraden door</dt><dd>" + (esc(g.aangeraden_door) || "–") + '</dd></dl><div class="acts"><a class="btn p" href="#bewerken-' + g.id + '">Bewerken</a><button class="btn" onclick="ask(' + g.id + ',1)">Verwijderen</button></div></div></div>' }
        function form(g) {
            var d = g || { naam: "", afbeelding_url: "", platform: "", genre: "", releasejaar: "", status: "", rating: 0, notitie: "", aangeraden_door: "" }; var rt = d.rating, url = d.afbeelding_url;
            var app = document.getElementById("app");
            app.innerHTML = '<a href="#games">← Terug naar games</a><h1 style="margin-top:8px">' + (g ? "Game bewerken" : "Game toevoegen") + '</h1><p class="sub">' + (g ? "Wijzig de gegevens van de game." : "Voeg een nieuwe game toe aan je overzicht.") + '</p><div class="card form" id="f">' +
                '<div><label>Naam game *</label><input id="naam" value="' + esc(d.naam) + '"><div class="err" id="e-naam"></div></div>' +
                '<div><label>Afbeelding * (uploaden)</label><div style="display:flex;gap:12px;align-items:center"><div id="pv" style="width:64px;flex:none"></div><input type="file" id="file" accept="image/*"></div><div class="err" id="e-img"></div></div>' +
                '<div class="row2"><div><label>Platform *</label><select id="platform">' + opts(PLAT, d.platform, "Selecteer platform") + '</select><div class="err" id="e-platform"></div></div>' +
                '<div><label>Genre *</label><select id="genre">' + opts(GEN, d.genre, "Selecteer genre") + '</select><div class="err" id="e-genre"></div></div></div>' +
                '<div class="row2"><div><label>Releasejaar *</label><input id="jaar" type="number" value="' + esc(d.releasejaar) + '"><div class="err" id="e-jaar"></div></div>' +
                '<div><label>Status *</label><select id="status">' + opts(STAT, d.status, "Selecteer status") + '</select><div class="err" id="e-status"></div></div></div>' +
                '<div><label>Beoordeling (1–5) *</label><div class="stars" id="st"></div><div class="err" id="e-rating"></div></div>' +
                '<div><label>Notitie</label><textarea id="notitie" rows="3">' + esc(d.notitie) + '</textarea></div>' +
                '<div><label>Aangeraden door</label><input id="door" value="' + esc(d.aangeraden_door) + '"></div>' +
                '<div class="acts"><button class="btn p" id="save">Opslaan</button><a class="btn" href="#games">Annuleren</a></div></div>';
            function $(i) { return document.getElementById(i) }
            function pv() { $("pv").innerHTML = url ? '<img class="th" src="' + esc(url) + '" alt="">' : '<div class="th">🖼️</div>' }
            function drawSt() {
                $("st").innerHTML = [1, 2, 3, 4, 5].map(function (n) { return '<button type="button" data-n="' + n + '" aria-label="' + n + ' sterren">' + (n <= rt ? "★" : "☆") + "</button>" }).join("");
                Array.prototype.forEach.call($("st").children, function (b) { b.onclick = function () { rt = +b.dataset.n; drawSt() } })
            }
            pv(); drawSt();
            $("file").onchange = function (e) { var f = e.target.files[0]; if (!f) return; var r = new FileReader(); r.onload = function () { var i = new Image(); i.onload = function () { var c = document.createElement("canvas"), s = Math.min(1, 300 / Math.max(i.width, i.height)); c.width = i.width * s; c.height = i.height * s; c.getContext("2d").drawImage(i, 0, 0, c.width, c.height); url = c.toDataURL("image/jpeg", .8); pv() }; i.src = r.result }; r.readAsDataURL(f) };
            $("save").onclick = function () {
                var v = { naam: $("naam").value.trim(), platform: $("platform").value, genre: $("genre").value, jaar: parseInt($("jaar").value, 10), status: $("status").value }, e = {}, max = new Date().getFullYear() + 2;
                if (!v.naam) e.naam = "Vul een naam in."; if (!url) e.img = "Voeg een afbeelding toe."; if (!v.platform) e.platform = "Kies een platform."; if (!v.genre) e.genre = "Kies een genre.";
                if (!v.jaar || v.jaar < 1970 || v.jaar > max) e.jaar = "Vul een geldig jaar in (1970–" + max + ")."; if (!v.status) e.status = "Kies een status."; if (!rt) e.rating = "Geef een beoordeling van 1 tot 5.";
                ["naam", "img", "platform", "genre", "jaar", "status", "rating"].forEach(function (k) { $("e-" + k).textContent = e[k] || "" });
                if (Object.keys(e).length) return toast("Ongeldige gegevens", "Controleer je invoer. Alle verplichte velden moeten worden ingevuld.", "e");
                var dup = games.some(function (x) { return x.naam.toLowerCase() === v.naam.toLowerCase() && x.releasejaar === v.jaar && (!g || x.id !== g.id) });
                if (dup) return toast("Duplicaat-melding", "Deze game bestaat al in je overzicht (zelfde naam en releasejaar).", "w");
                var o = { naam: v.naam, afbeelding_url: url, platform: v.platform, genre: v.genre, releasejaar: v.jaar, status: v.status, rating: rt, notitie: $("notitie").value.trim(), aangeraden_door: $("door").value.trim() };
                if (g) Object.assign(g, o); else { o.id = nextId++; games.push(o) }
                save(); toast("Game opgeslagen", g ? "De game is succesvol bijgewerkt." : "De game is succesvol toegevoegd aan je overzicht."); go("games")
            }
        }
        function ask(id, fromDetail) {
            var g = games.filter(function (x) { return x.id === id })[0]; if (!g) return; var o = document.createElement("div"); o.className = "ov";
            o.innerHTML = '<div class="modal"><div style="font-size:2rem">🗑️</div><h2 style="margin:6px 0">Game verwijderen</h2><p>Weet je zeker dat je de game “' + esc(g.naam) + "” (" + g.releasejaar + ') wilt verwijderen?</p><div class="acts"><button class="btn" id="no">Annuleren</button><button class="btn d" id="yes">Verwijderen</button></div></div>';
            document.body.appendChild(o); o.querySelector("#no").onclick = function () { o.remove() };
            o.querySelector("#yes").onclick = function () { games = games.filter(function (x) { return x.id !== id }); save(); o.remove(); toast("Game verwijderd", "De game is succesvol verwijderd uit het overzicht."); if (fromDetail) go("games"); else route() }
        }
        function about() { document.getElementById("app").innerHTML = '<h1>Over ons</h1><div class="card"><p>GameSpark helpt je om je gamecollectie bij te houden: voeg games toe, geef ze een rating van 1 tot 5, zet er een notitie bij en noteer wie de game heeft aangeraden.</p></div>' }
        window.addEventListener("hashchange", route); load(); route();