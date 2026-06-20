const form = document.getElementById("application-form");

const companyInput = document.getElementById("company-input");
const positionInput = document.getElementById("position-input");
const dateInput = document.getElementById("date-input");

const appliedList = document.getElementById("applied-list");
const interviewList = document.getElementById("interview-list");
const rejectedList = document.getElementById("rejected-list");

const totalCount = document.getElementById("total-count");
const appliedCount = document.getElementById("applied-count");
const interviewCount = document.getElementById("interview-count");
const rejectedCount = document.getElementById("rejected-count");

const savedApplications = localStorage.getItem("applications");

const applications = savedApplications
  ? JSON.parse(savedApplications)
  : [];

renderApplications();

form.addEventListener("submit", function (event) {
  event.preventDefault();

  const application = {
    company: companyInput.value,
    position: positionInput.value,
    date: dateInput.value,
    status: "applied",
  };

  applications.push(application);

  saveApplications();
  renderApplications();

  companyInput.value = "";
  positionInput.value = "";
  dateInput.value = "";
});

function saveApplications() {
  localStorage.setItem("applications", JSON.stringify(applications));
}

function updateStats() {
  totalCount.textContent = applications.length;

  appliedCount.textContent = applications.filter(
    app => app.status === "applied"
  ).length;

  interviewCount.textContent = applications.filter(
    app => app.status === "interview"
  ).length;

  rejectedCount.textContent = applications.filter(
    app => app.status === "rejected"
  ).length;
}

function renderApplications() {
  appliedList.innerHTML = "";
  interviewList.innerHTML = "";
  rejectedList.innerHTML = "";

  applications.forEach(function (application, index) {

    const card = document.createElement("div");

    const text = document.createElement("p");

    text.textContent =
      `${application.company} - ${application.position} - ${application.date}`;

    const interviewButton = document.createElement("button");
    interviewButton.textContent = "Interview";

    interviewButton.addEventListener("click", function () {
      application.status = "interview";
      saveApplications();
      renderApplications();
    });

    const rejectedButton = document.createElement("button");
    rejectedButton.textContent = "Rejected";

    rejectedButton.addEventListener("click", function () {
      application.status = "rejected";
      saveApplications();
      renderApplications();
    });

    const appliedButton = document.createElement("button");
    appliedButton.textContent = "Applied";

    appliedButton.addEventListener("click", function () {
      application.status = "applied";
      saveApplications();
      renderApplications();
    });

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";

    deleteButton.addEventListener("click", function () {
      applications.splice(index, 1);
      saveApplications();
      renderApplications();
    });

    const buttonContainer = document.createElement("div");
    buttonContainer.classList.add("card-buttons");

    buttonContainer.appendChild(appliedButton);
    buttonContainer.appendChild(interviewButton);
    buttonContainer.appendChild(rejectedButton);
    buttonContainer.appendChild(deleteButton);

    card.appendChild(text);
    card.appendChild(buttonContainer);

    if (application.status === "applied") {
      appliedList.appendChild(card);
    }

    if (application.status === "interview") {
      interviewList.appendChild(card);
    }

    if (application.status === "rejected") {
      rejectedList.appendChild(card);
    }
  });

  if (appliedList.innerHTML === "") {
    appliedList.innerHTML =
      '<p class="empty-message">No applications</p>';
  }

  if (interviewList.innerHTML === "") {
    interviewList.innerHTML =
      '<p class="empty-message">No interviews</p>';
  }

  if (rejectedList.innerHTML === "") {
    rejectedList.innerHTML =
      '<p class="empty-message">No rejections</p>';
  }

  updateStats();
}