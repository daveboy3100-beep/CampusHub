// CampusHub — Student Workspace

document.addEventListener("DOMContentLoaded", () => {

  // Page titles
  const pageTitles = {
    dashboard: "Dashboard",
    courses: "My Courses",
    library: "Study Library",
    "ai-tutor": "AI Tutor",
    quizzes: "Practice Quizzes",
    timetable: "Timetable",
    community: "Campus Community",
    marketplace: "Marketplace",
    opportunities: "Opportunities",
    progress: "My Progress",
    profile: "Academic Profile"
  };

  // Safe local storage
  function loadData(key, fallback) {
    try {
      const data = localStorage.getItem(key);
      return data ? JSON.parse(data) : fallback;
    } catch (error) {
      return fallback;
    }
  }

  function saveData(key, data) {
    try {
      localStorage.setItem(key, JSON.stringify(data));
      return true;
    } catch (error) {
      alert("Unable to save data on this device.");
      return false;
    }
  }

  // Load saved student information
  let profile = loadData("campushubProfile", {});
  let courses = loadData("campushubCourses", []);

  if (!profile || typeof profile !== "object") {
    profile = {};
  }

  if (!Array.isArray(courses)) {
    courses = [];
  }

  // Page navigation
  const pages = document.querySelectorAll(".page");

  function showPage(pageId) {
    const selectedPage = document.getElementById(pageId);

    if (!selectedPage || !pageTitles[pageId]) return;

    pages.forEach(page => {
      page.classList.remove("active");
    });

    selectedPage.classList.add("active");

    document.getElementById("pageTitle").textContent =
      pageTitles[pageId];

    document.querySelectorAll("[data-page]").forEach(btn => {
      const active = btn.dataset.page === pageId;

      if (btn.matches(".nav-link, .bottom-link")) {
        btn.classList.toggle("active", active);

        if (active) {
          btn.setAttribute("aria-current", "page");
        } else {
          btn.removeAttribute("aria-current");
        }
      }
    });

    window.scrollTo(0, 0);
  }

  document.querySelectorAll("[data-page]").forEach(btn => {
    btn.addEventListener("click", () => {
      showPage(btn.dataset.page);
    });
  });

  // Academic profile
  const profileForm = document.getElementById("profileForm");
  const fields = ["university", "faculty", "department", "level"];

  function displayProfile() {
    fields.forEach(field => {
      const displayId =
        "profile" + field.charAt(0).toUpperCase() + field.slice(1);

      const value = typeof profile[field] === "string"
        ? profile[field] : "";

      document.getElementById(displayId).textContent =
        value || "Not selected";

      document.getElementById(field).value = value;
    });

    document.getElementById("setupProfileBtn").textContent =
      fields.every(field => profile[field])
        ? "Edit Academic Profile"
        : "Set Up Academic Profile";
  }

  document.getElementById("setupProfileBtn")
    .addEventListener("click", () => showPage("profile"));

  document.getElementById("profileBtn")
    .addEventListener("click", () => showPage("profile"));

  profileForm.addEventListener("submit", event => {
    event.preventDefault();

    const updatedProfile = {};

    for (const field of fields) {
      updatedProfile[field] =
        document.getElementById(field).value.trim();

      if (!updatedProfile[field]) {
        alert("Please complete all profile fields.");
        return;
      }
    }

    if (saveData("campushubProfile", updatedProfile)) {
      profile = updatedProfile;
      displayProfile();
      showPage("dashboard");
      alert("Academic profile saved successfully!");
    }
  });

  // Course management
  const courseList = document.getElementById("courseList");
  const courseCount = document.getElementById("courseCount");

  function displayCourses() {
    courseList.replaceChildren();
    courseCount.textContent = courses.length;

    if (courses.length === 0) {
      const message = document.createElement("p");
      message.textContent = "You haven't added any courses yet.";
      courseList.appendChild(message);
      return;
    }

    courses.forEach((course, index) => {
      const row = document.createElement("div");

      row.style.cssText =
        "display:flex;align-items:center;justify-content:space-between;" +
        "gap:12px;padding:14px 0;border-bottom:1px solid #dce3ef;";

      const name = document.createElement("strong");
      name.textContent = String(course);
      name.style.overflowWrap = "anywhere";

      const removeBtn = document.createElement("button");
      removeBtn.textContent = "Remove";
      removeBtn.style.cssText =
        "background:#fff0f0;color:#a32020;padding:8px 12px;" +
        "border-radius:8px;flex-shrink:0;";

      removeBtn.addEventListener("click", () => {
        if (!confirm("Remove this course?")) return;

        const updated = courses.filter((_, i) => i !== index);

        if (saveData("campushubCourses", updated)) {
          courses = updated;
          displayCourses();
        }
      });

      row.append(name, removeBtn);
      courseList.appendChild(row);
    });
  }

  document.getElementById("addCourseBtn")
    .addEventListener("click", () => {

      const input = prompt("Enter your course code and name:");

      if (!input || !input.trim()) return;

      const course = input.trim();

      if (courses.some(item =>
        String(item).toLowerCase() === course.toLowerCase()
      )) {
        alert("This course has already been added.");
        return;
      }

      const updated = [...courses, course];

      if (saveData("campushubCourses", updated)) {
        courses = updated;
        displayCourses();
      }
    });

  // Mobile access to all features
  const mobileNav = document.querySelector(".bottom-nav");

  const moreBtn = document.createElement("button");
  moreBtn.className = "bottom-link";
  moreBtn.innerHTML = "<span style='font-size:22px'>•••</span><span>More</span>";
  moreBtn.setAttribute("aria-label", "More CampusHub features");

  mobileNav.appendChild(moreBtn);

  const moreMenu = document.createElement("dialog");

  moreMenu.style.cssText =
    "border:none;border-radius:18px;padding:20px;" +
    "width:90%;max-width:400px;color:#17243c;" +
    "background:white;max-height:80vh;overflow:auto;";

  const heading = document.createElement("h2");
  heading.textContent = "Explore CampusHub";
  heading.style.marginBottom = "12px";
  moreMenu.appendChild(heading);

  const extraPages = [
    "library", "quizzes", "timetable",
    "marketplace", "opportunities", "progress"
  ];

  extraPages.forEach(id => {
    const btn = document.createElement("button");
    btn.className = "primary-btn";
    btn.textContent = pageTitles[id];
    btn.style.cssText =
      "display:block;width:100%;margin:8px 0;text-align:left;";

    btn.addEventListener("click", () => {
      moreMenu.close();
      showPage(id);
    });

    moreMenu.appendChild(btn);
  });

  const closeBtn = document.createElement("button");
  closeBtn.textContent = "Close";
  closeBtn.className = "primary-btn";
  closeBtn.style.width = "100%";

  closeBtn.addEventListener("click", () => moreMenu.close());

  moreMenu.appendChild(closeBtn);
  document.body.appendChild(moreMenu);

  moreBtn.addEventListener("click", () => {
    moreMenu.showModal();
  });

  // Initialize dashboard
  displayProfile();
  displayCourses();
  showPage("dashboard");

});
