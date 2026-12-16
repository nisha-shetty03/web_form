$(function () {
  const now = new Date();
  $("#year").text(now.getFullYear());
  $("#today").text(now.toLocaleDateString("en-IN"));

  const h = now.getHours();
  $("#greeting").text(h < 12 ? "Good morning, and welcome." : h < 17 ? "Good afternoon, and welcome." : "Good evening, and welcome.");

  // Dark mode, remembered between pages where the browser allows it
  function setTheme(dark) {
    $("body").toggleClass("dark", dark);
    $("#theme").text(dark ? "Light mode" : "Dark mode");
  }
  try { setTheme(localStorage.getItem("theme") === "dark"); } catch (e) {}
  $("#theme").on("click", function () {
    const dark = !$("body").hasClass("dark");
    setTheme(dark);
    try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch (e) {}
  });

  // Collapsible resume sections
  $(".toggle").on("click", function () {
    const open = $(this).attr("aria-expanded") === "true";
    $(this).attr("aria-expanded", !open).closest(".block").find(".content").slideToggle();
  });

  // Animated skill bars
  $(".bar i").each(function () {
    $(this).animate({ width: $(this).data("level") + "%" }, 900);
  });

  // Age from date of birth
  if ($("#dob").length) {
    const dob = new Date($("#dob").attr("datetime"));
    let age = now.getFullYear() - dob.getFullYear();
    if (now < new Date(now.getFullYear(), dob.getMonth(), dob.getDate())) age--;
    $("#age").text(age + " years");
  }

  $("#print").on("click", () => window.print());

  // Form validation
  $("#contact").on("submit", function (e) {
    e.preventDefault();
    const name = $("#name").val().trim(), email = $("#email").val().trim(), msg = $("#msg").val().trim();
    let text = "Your message is filled in correctly. This demo does not send it.";
    if (!name || !msg) text = "Enter your name and a message.";
    else if (!/^\S+@\S+\.\S+$/.test(email)) text = "Enter a valid email, such as name@example.com.";
    $("#status").text(text);
  });
});

// Bio-data tabs
$(function () {
  $(".tab").on("click", function () {
    $(".tab").attr("aria-pressed", "false");
    $(this).attr("aria-pressed", "true");
    $(".panel").hide();
    $($(this).data("target")).fadeIn();
  });
});

// Project explanations
$(function () {
  $(".proj").on("click", function () {
    const open = $(this).attr("aria-expanded") === "true";
    $(this).attr("aria-expanded", !open).next("p").prop("hidden", open);
  });
});

// Home page interactions
$(function () {
  const hellos = ["Hello! Nice to meet you.", "Namaskara! Welcome.", "Glad you stopped by."];
  let n = 0;
  $("#hello").on("click", function () {
    $(this).toggleClass("spin");
    $("#reply").hide().text(hellos[n++ % hellos.length]).fadeIn();
  });
  const idle = $("#hint").text();
  $(".choices .button")
    .on("mouseenter focus", function () { $("#hint").text($(this).data("hint")); })
    .on("mouseleave blur", function () { $("#hint").text(idle); });
});