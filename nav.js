/* 고민지 마음연구소 · 공통 내비게이션
   - 모바일: 햄버거 메뉴 열기/닫기 + OUR PROGRAMS 아코디언
   - 데스크톱: OUR PROGRAMS 드롭다운 (hover / focus / click) */
(function () {
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  var dropItem = document.querySelector(".has-dropdown");
  var dropBtn = document.querySelector(".nav-drop");
  var desktop = window.matchMedia("(min-width: 860px)");

  function closeNav() {
    if (!toggle || !nav) return;
    nav.classList.remove("open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "메뉴 열기");
  }

  function closeDrop() {
    if (!dropItem || !dropBtn) return;
    dropItem.classList.remove("open");
    dropBtn.setAttribute("aria-expanded", "false");
  }

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "메뉴 닫기" : "메뉴 열기");
      if (!open) closeDrop();
    });
  }

  if (dropBtn && dropItem) {
    dropBtn.addEventListener("click", function (e) {
      e.preventDefault();
      var open = !dropItem.classList.contains("open");
      dropItem.classList.toggle("open", open);
      dropBtn.setAttribute("aria-expanded", open ? "true" : "false");
    });
  }

  if (dropItem) {
    dropItem.addEventListener("focusout", function (e) {
      if (!dropItem.contains(e.relatedTarget)) closeDrop();
    });
  }

  document.addEventListener("click", function (e) {
    if (dropItem && !dropItem.contains(e.target)) closeDrop();
    if (nav && toggle && nav.classList.contains("open") && !nav.contains(e.target) && !toggle.contains(e.target)) {
      closeNav();
    }
  });

  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") {
      closeDrop();
      closeNav();
    }
  });

  // 예전 상태로 남지 않도록: 화면 폭이 데스크톱으로 바뀌면 모바일 메뉴를 닫습니다.
  function resetForDesktop() {
    if (desktop.matches) {
      closeNav();
      closeDrop();
    }
  }
  if (desktop.addEventListener) desktop.addEventListener("change", resetForDesktop);
  else if (desktop.addListener) desktop.addListener(resetForDesktop);
})();
