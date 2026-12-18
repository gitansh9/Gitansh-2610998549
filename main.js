/* ===== Syntax highlighter + copy button for the code viewer ===== */
(function () {
  "use strict";

  function esc(s) {
    return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  }
  function span(cls, s) { return '<span class="tk-' + cls + '">' + s + "</span>"; }

  // Escape the gaps between regex matches and let cb() style each match
  function tokenize(src, re, cb) {
    var out = "", last = 0;
    src.replace(re, function () {
      var a = arguments, m = a[0], idx = a[a.length - 2];
      out += esc(src.slice(last, idx)) + cb.apply(null, a);
      last = idx + m.length;
      return m;
    });
    return out + esc(src.slice(last));
  }

  /* ---------- CSS ---------- */
  function cssValue(v) {
    var re = /("[^"]*"|'[^']*')|(#[0-9a-fA-F]{3,8}\b|-?\d*\.?\d+(?:px|rem|em|%|vh|vw|ms|s|deg|fr)?)/g;
    return tokenize(v, re, function (m, str, num) { return str ? span("str", esc(m)) : span("num", esc(m)); });
  }
  function highlightCSS(src) {
    var re = /(\s+)|(\/\*[\s\S]*?\*\/)|([^{}]+?)(\{)|(\})|([^{};]+?)(:)([^;{}]*)(;|(?=\}))/g;
    return tokenize(src, re, function (m, ws, com, sel, ob, cb, prop, colon, val, semi) {
      if (ws) return ws;
      if (com) return span("com", esc(com));
      if (sel) {
        var p = /^(\s*)([\s\S]*?)(\s*)$/.exec(sel);
        return p[1] + span(p[2].charAt(0) === "@" ? "kw" : "tag", esc(p[2])) + p[3] + "{";
      }
      if (cb) return "}";
      var q = /^(\s*)([\s\S]*)$/.exec(prop);
      return q[1] + span("attr", esc(q[2])) + ":" + cssValue(val) + esc(semi);
    });
  }

  /* ---------- JavaScript ---------- */
  function highlightJS(src) {
    var re = /(\/\/[^\n]*|\/\*[\s\S]*?\*\/)|("(?:\\.|[^"\\])*"|'(?:\\.|[^'\\])*'|`(?:\\.|[^`\\])*`)|\b(var|let|const|function|return|if|else|for|while|new|this|true|false|null)\b|\b(\d+(?:\.\d+)?)\b/g;
    return tokenize(src, re, function (m, com, str, kw, num) {
      return span(com ? "com" : str ? "str" : kw ? "kw" : "num", esc(m));
    });
  }

  /* ---------- HTML (also handles inline <style> and <script>) ---------- */
  function highlightTag(tag) {
    var m = /^<(\/?)([A-Za-z!][^\s>\/]*)([\s\S]*?)(\/?)>$/.exec(tag);
    if (!m) return esc(tag);
    var attrs = tokenize(m[3], /("[^"]*"|'[^']*')|([\w:-]+)/g, function (x, str, name) {
      return str ? span("str", esc(str)) : span("attr", esc(name));
    });
    return esc("<" + m[1]) + span("tag", esc(m[2])) + attrs + esc(m[4] + ">");
  }
  function highlightHTML(src) {
    var re = /(<!--[\s\S]*?-->)|(<style[^>]*>)([\s\S]*?)(<\/style>)|(<script[^>]*>)([\s\S]*?)(<\/script>)|(<\/?[A-Za-z!][^>]*>)/gi;
    return tokenize(src, re, function (m, com, so, sc, sce, jo, jc, jce, tag) {
      if (com) return span("com", esc(com));
      if (so)  return highlightTag(so) + highlightCSS(sc) + highlightTag(sce);
      if (jo)  return highlightTag(jo) + highlightJS(jc) + highlightTag(jce);
      return highlightTag(tag);
    });
  }

  function highlight(src, lang) {
    if (lang === "css") return highlightCSS(src);
    if (lang === "js") return highlightJS(src);
    return highlightHTML(src);   // html and svg
  }

  /* ---------- Copy to clipboard ---------- */
  function copyText(text, done) {
    function fallback() {
      var ta = document.createElement("textarea");
      ta.value = text; ta.style.position = "fixed"; ta.style.opacity = "0";
      document.body.appendChild(ta); ta.select();
      try { document.execCommand("copy"); done(true); } catch (e) { done(false); }
      document.body.removeChild(ta);
    }
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(function () { done(true); }, fallback);
    } else { fallback(); }
  }

  /* ---------- Init ---------- */
  document.querySelectorAll(".code-wrap").forEach(function (wrap) {
    var codeEl = wrap.querySelector("code");
    var raw = codeEl.textContent.replace(/\n$/, "");
    var lines = raw.split("\n").length, nums = [];
    for (var i = 1; i <= lines; i++) nums.push(i);

    codeEl.innerHTML = highlight(raw, wrap.getAttribute("data-lang"));
    wrap.querySelector(".gutter").textContent = nums.join("\n");

    var btn = document.querySelector('[data-copy="' + wrap.id + '"]');
    if (btn) {
      btn.addEventListener("click", function () {
        copyText(raw, function (ok) {
          var old = btn.textContent;
          btn.textContent = ok ? "Copied!" : "Press Ctrl+C";
          setTimeout(function () { btn.textContent = old; }, 1800);
        });
      });
    }
  });
})();
