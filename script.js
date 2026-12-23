
// CampusHub Dashboard

document.addEventListener("DOMContentLoaded", () => {

  // Mobile navigation
  const sidebar = document.getElementById("sidebar");
  const menuBtn = document.getElementById("menuBtn");
  const navLinks = document.querySelectorAll(".nav-link");

  menuBtn.addEventListener("click", () => {
    sidebar.classList.toggle("open");
  });

  navLinks.forEach(link => {
    link.addEventListener("click", () => {

      navLinks.forEach(item => {
        item.classList.remove("active");
      });

      link.classList.add("active");
      sidebar.classList.remove("open");

    });
  });

  // Close sidebar when clicking outside
  document.addEventListener("click", (event) => {

    if (
      !sidebar.contains(event.target) &&
      !menuBtn.contains(event.target)
    ) {
      sidebar.classList.remove("open");
    }

  });

  // Academic profile
  const setupProfileBtn =
    document.getElementById("setupProfileBtn");

  const profileBtn =
    document.getElementById("profileBtn");

  const profileFields =
    document.querySelectorAll(".profile-info h3");

  let profile = JSON.parse(
    localStorage.getItem("campushubProfile")
  ) || {};

  function displayProfile() {

    profileFields[0].textContent =
      profile.university || "Not selected";

    profileFields[1].textContent =
      profile.faculty || "Not selected";

    profileFields[2].textContent =
      profile.department || "Not selected";

    profileFields[3].textContent =
      profile.level || "Not selected";

  }

  function setupProfile() {

    const university = prompt(
      "Enter your university:",
      profile.university || ""
    );

    if (!university) return;

    const faculty = prompt(
      "Enter your faculty:",
      profile.faculty || ""
    );

    if (!faculty) return;

    const department = prompt(
      "Enter your department:",
      profile.department || ""
    );

    if (!department) return;

    const level = prompt(
      "Enter your level (e.g. 100 Level):",
      profile.level || ""
    );

    if (!level) return;

    profile = {
      university,
      faculty,
      department,
      level
    };

    localStorage.setItem(
      "campushubProfile",
      JSON.stringify(profile)
    );

    displayProfile();

    alert("Academic profile saved!");

  }

  setupProfileBtn.addEventListener(
    "click", setupProfile
  );

  profileBtn.addEventListener(
    "click", setupProfile
  );

  displayProfile();

  // Course management
  const addCourseBtn =
    document.getElementById("addCourseBtn");

  const courseCard =
    document.querySelector("#courses .empty-card");

  let courses = JSON.parse(
    localStorage.getItem("campushubCourses")
  ) || [];

  function displayCourses() {

    courseCard.innerHTML = "";

    if (courses.length === 0) {

      const message = document.createElement("p");
      message.textContent =
        "You haven't added any courses yet.";

      courseCard.appendChild(message);

    }

    courses.forEach(course => {

      const item = document.createElement("p");
      item.textContent = course;

      courseCard.appendChild(item);

    });

    courseCard.appendChild(addCourseBtn);

  }

  addCourseBtn.addEventListener("click", () => {

    const course = prompt(
      "Enter your course code and name:"
    );

    if (!course || !course.trim()) return;

    courses.push(course.trim());

    localStorage.setItem(
      "campushubCourses",
      JSON.stringify(courses)
    );

    displayCourses();

  });

  displayCourses();

  // Sign in
  document.getElementById("loginBtn")
    .addEventListener("click", () => {

      alert("Sign-in will be available soon.");

    });

  // Notifications
  document.getElementById("notificationBtn")
    .addEventListener("click", () => {

      alert("You have no notifications yet.");

    });

  // Study library
  document.querySelector("#library button")
    .addEventListener("click", () => {

      alert("The Study Library is coming soon.");

    });

});
