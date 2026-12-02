(() => {
  const { pathname, search, hash } = window.location;
  if (pathname === "/vixen" || pathname.startsWith("/vixen/")) {
    const suffix = pathname.slice("/vixen".length) || "/";
    window.location.replace("/ilek" + suffix + search + hash);
  }
})();
