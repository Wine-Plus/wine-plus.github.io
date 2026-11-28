// Points the download buttons straight at the files of the latest
// Q4Wine-Plus release. Without JavaScript, or if GitHub's API is not
// reachable, they keep linking to the release page.
(async () => {
  try {
    const r = await fetch("https://api.github.com/repos/Wine-Plus/q4wine/releases/latest");
    if (!r.ok) return;
    const rel = await r.json();
    const find = (re) => (rel.assets || []).find((a) => re.test(a.name));
    const deb = find(/_amd64\.deb$/);
    const tar = find(/-linux-x86_64\.tar\.gz$/);
    if (deb) {
      document.getElementById("dl-deb").href = deb.browser_download_url;
      document.getElementById("deb-cmd").textContent = `sudo apt install ./${deb.name}`;
    }
    if (tar) document.getElementById("dl-tar").href = tar.browser_download_url;
    const version = (rel.tag_name || "").replace(/^plus-/, "");
    if (version) {
      const note = document.getElementById("dl-note");
      note.textContent = `Q4Wine-Plus ${version}. ` + note.textContent;
    }
  } catch (e) {
    // keep the release page links
  }
})();
