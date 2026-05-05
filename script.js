function getEntries() {
  let data = localStorage.getItem("entries");

  if (data === null) {
    return [];
  }

  return JSON.parse(data);
}

function saveEntries(entries) {
  localStorage.setItem("entries", JSON.stringify(entries));
}

function getEntryIdFromURL() {
  let params = new URLSearchParams(window.location.search);
  let id = params.get("id");

  if (id === null) {
    return "";
  }

  return id;
}

function toggleFields() {
  let typeInput = document.getElementById("videoType");
  let tutorialSection = document.getElementById("tutorialSection");
  let stepNameInput = document.getElementById("stepName");

  if (!typeInput || !tutorialSection || !stepNameInput) {
    return;
  }

  if (typeInput.value === "Performance") {
    tutorialSection.style.display = "none";
    stepNameInput.placeholder = "If needed, enter performance or step name";
  } else {
    tutorialSection.style.display = "block";
    stepNameInput.placeholder = "Enter step name";
  }
}

function normalizeYouTubeURL(url) {
  let cleaned = url.trim();

  if (cleaned.includes("youtube.com/watch?v=")) {
    let parts = cleaned.split("v=");
    if (parts.length > 1) {
      let videoId = parts[1].split("&")[0];
      return "https://www.youtube.com/embed/" + videoId;
    }
  }

  if (cleaned.includes("youtu.be/")) {
    let parts = cleaned.split("youtu.be/");
    if (parts.length > 1) {
      let videoId = parts[1].split("?")[0];
      return "https://www.youtube.com/embed/" + videoId;
    }
  }

  if (cleaned.includes("youtube.com/embed/")) {
    let embedParts = cleaned.split("youtube.com/embed/");
    if (embedParts.length > 1) {
      let videoId = embedParts[1].split("?")[0];
      return "https://www.youtube.com/embed/" + videoId;
    }
  }

  return cleaned;
}

function saveEntry() {
  let videoTypeInput = document.getElementById("videoType");
  let stepNameInput = document.getElementById("stepName");
  let eventNameInput = document.getElementById("eventName");
  let semesterInput = document.getElementById("semester");
  let yearInput = document.getElementById("year");
  let videoTitleInput = document.getElementById("videoTitle");
  let videoURLInput = document.getElementById("videoURL");
  let tutorialURLInput = document.getElementById("tutorialURL");

  if (
    !videoTypeInput ||
    !stepNameInput ||
    !eventNameInput ||
    !semesterInput ||
    !yearInput ||
    !videoTitleInput ||
    !videoURLInput
  ) {
    return;
  }

  let idFromURL = getEntryIdFromURL();

  let videoType = videoTypeInput.value.trim();
  let stepName = stepNameInput.value.trim();
  let eventName = eventNameInput.value.trim();
  let semester = semesterInput.value.trim();
  let year = yearInput.value.trim();
  let videoTitle = videoTitleInput.value.trim();
  let videoURL = normalizeYouTubeURL(videoURLInput.value.trim());
  let tutorialURL = "";

  if (tutorialURLInput) {
    tutorialURL = normalizeYouTubeURL(tutorialURLInput.value.trim());
  }

  if (videoURL === "") {
    alert("Please enter a video URL.");
    return;
  }

  let entries = getEntries();

  if (idFromURL === "") {
    let entry = {
      id: Date.now(),
      videoType: videoType,
      stepName: stepName,
      eventName: eventName,
      semester: semester,
      year: year,
      videoTitle: videoTitle,
      videoURL: videoURL,
      tutorialURL: tutorialURL
    };

    entries.push(entry);
  } else {
    for (let i = 0; i < entries.length; i++) {
      if (String(entries[i].id) === idFromURL) {
        entries[i].videoType = videoType;
        entries[i].stepName = stepName;
        entries[i].eventName = eventName;
        entries[i].semester = semester;
        entries[i].year = year;
        entries[i].videoTitle = videoTitle;
        entries[i].videoURL = videoURL;
        entries[i].tutorialURL = tutorialURL;
      }
    }
  }

  saveEntries(entries);
  window.location.href = "library.html";
}

function loadEditForm() {
  let idFromURL = getEntryIdFromURL();

  if (idFromURL === "") {
    toggleFields();
    return;
  }

  let entries = getEntries();

  for (let i = 0; i < entries.length; i++) {
    if (String(entries[i].id) === idFromURL) {
      let entry = entries[i];

      let formHeading = document.getElementById("formHeading");
      let formSubtitle = document.getElementById("formSubtitle");
      let saveButton = document.getElementById("saveButton");

      let videoTypeInput = document.getElementById("videoType");
      let stepNameInput = document.getElementById("stepName");
      let eventNameInput = document.getElementById("eventName");
      let semesterInput = document.getElementById("semester");
      let yearInput = document.getElementById("year");
      let videoTitleInput = document.getElementById("videoTitle");
      let videoURLInput = document.getElementById("videoURL");
      let tutorialURLInput = document.getElementById("tutorialURL");

      if (formHeading) {
        formHeading.textContent = "Edit Video";
      }

      if (formSubtitle) {
        formSubtitle.textContent = "Edit an existing video";
      }

      if (saveButton) {
        saveButton.textContent = "Update Video";
      }

      if (videoTypeInput) {
        videoTypeInput.value = entry.videoType;
      }

      if (stepNameInput) {
        stepNameInput.value = entry.stepName;
      }

      if (eventNameInput) {
        eventNameInput.value = entry.eventName;
      }

      if (semesterInput) {
        semesterInput.value = entry.semester;
      }

      if (yearInput) {
        yearInput.value = entry.year;
      }

      if (videoTitleInput) {
        videoTitleInput.value = entry.videoTitle;
      }

      if (videoURLInput) {
        videoURLInput.value = entry.videoURL;
      }

      if (tutorialURLInput) {
        tutorialURLInput.value = entry.tutorialURL;
      }

      toggleFields();
    }
  }
}

function deleteEntry(id) {
  let entries = getEntries();
  let updatedEntries = [];

  for (let i = 0; i < entries.length; i++) {
    if (entries[i].id !== id) {
      updatedEntries.push(entries[i]);
    }
  }

  saveEntries(updatedEntries);
  showAllEntries();
  clearSearchResults();
}

function formatEntryTitle(entry) {
  if (entry.videoType === "Performance") {
    if (entry.eventName !== "") {
      return entry.eventName;
    }
    return "Performance";
  }

  if (entry.stepName !== "") {
    return entry.stepName;
  }

  return "Single Step";
}

function formatEntryDetails(entry) {
  return entry.eventName + " | " + entry.semester + " " + entry.year + " | " + entry.videoType;
}

function createEntryCard(entry) {
  let card = document.createElement("div");
  card.className = "card";

  let link = document.createElement("a");
  link.href = "video.html?id=" + entry.id;

  let title = document.createElement("h2");
  title.textContent = formatEntryTitle(entry);

  let meta1 = document.createElement("p");
  meta1.className = "meta";
  meta1.textContent = formatEntryDetails(entry);

  let meta2 = document.createElement("p");
  meta2.className = "meta";
  meta2.textContent = entry.videoTitle;

  link.appendChild(title);
  link.appendChild(meta1);
  link.appendChild(meta2);

  let actions = document.createElement("div");
  actions.className = "action-row";

  let editLink = document.createElement("a");
  editLink.href = "add.html?id=" + entry.id;
  editLink.className = "button-link small-link";
  editLink.textContent = "Edit";

  let deleteButton = document.createElement("button");
  deleteButton.textContent = "Delete";
  deleteButton.className = "small-delete";

  deleteButton.addEventListener("click", function () {
    let confirmed = confirm("Are you sure you want to delete this video?");
    if (confirmed) {
      deleteEntry(entry.id);
    }
  });

  actions.appendChild(editLink);
  actions.appendChild(deleteButton);

  card.appendChild(link);
  card.appendChild(actions);

  return card;
}

function showAllEntries() {
  let container = document.getElementById("entryList");

  if (!container) {
    return;
  }

  container.innerHTML = "";

  let entries = getEntries();

  entries.sort(function (a, b) {
    return b.id - a.id;
  });

  if (entries.length === 0) {
    let empty = document.createElement("div");
    empty.className = "card";
    empty.textContent = "No videos have been added yet.";
    container.appendChild(empty);
    return;
  }

  for (let i = 0; i < entries.length; i++) {
    container.appendChild(createEntryCard(entries[i]));
  }
}

function clearSearchResults() {
  let searchResults = document.getElementById("searchResults");

  if (!searchResults) {
    return;
  }

  searchResults.innerHTML = "";
}

function displaySearchResults(entriesToShow) {
  let searchResults = document.getElementById("searchResults");

  if (!searchResults) {
    return;
  }

  searchResults.innerHTML = "";

  if (entriesToShow.length === 0) {
    let empty = document.createElement("div");
    empty.className = "card";
    empty.textContent = "There is nothing here yet.";
    searchResults.appendChild(empty);
    return;
  }

  for (let i = 0; i < entriesToShow.length; i++) {
    searchResults.appendChild(createEntryCard(entriesToShow[i]));
  }
}

function showRecentEntries() {
  let entries = getEntries();

  entries.sort(function (a, b) {
    return b.id - a.id;
  });

  let recentEntries = [];

  for (let i = 0; i < entries.length && i < 5; i++) {
    recentEntries.push(entries[i]);
  }

  displaySearchResults(recentEntries);
}

function searchEntries() {
  let searchInput = document.getElementById("searchInput");

  if (!searchInput) {
    return;
  }

  let query = searchInput.value.trim().toLowerCase();

  if (query === "") {
    showRecentEntries();
    return;
  }

  let entries = getEntries();
  let matches = [];

  for (let i = 0; i < entries.length; i++) {
    let entry = entries[i];

    let stepName = entry.stepName.toLowerCase();
    let eventName = entry.eventName.toLowerCase();
    let semester = entry.semester.toLowerCase();
    let year = entry.year.toLowerCase();
    let videoType = entry.videoType.toLowerCase();
    let videoTitle = entry.videoTitle.toLowerCase();

    if (
      stepName.includes(query) ||
      eventName.includes(query) ||
      semester.includes(query) ||
      year.includes(query) ||
      videoType.includes(query) ||
      videoTitle.includes(query)
    ) {
      matches.push(entry);
    }
  }

  matches.sort(function (a, b) {
    return b.id - a.id;
  });

  displaySearchResults(matches);
}

function toggleSearch() {
  let searchSection = document.getElementById("searchSection");

  if (!searchSection) {
    return;
  }

  searchSection.classList.remove("hidden-search");
  showRecentEntries();
}

function closeSearch() {
  let searchSection = document.getElementById("searchSection");

  if (!searchSection) {
    return;
  }

  searchSection.classList.add("hidden-search");
}

function loadVideoPage() {
  let params = new URLSearchParams(window.location.search);
  let id = params.get("id");

  if (id === null) {
    return;
  }

  let entries = getEntries();

  for (let i = 0; i < entries.length; i++) {
    let entry = entries[i];

    if (String(entry.id) === id) {
      let entryHeading = document.getElementById("entryHeading");
      let entryDetails = document.getElementById("entryDetails");
      let videoSectionTitle = document.getElementById("videoSectionTitle");
      let mainVideoFrame = document.getElementById("mainVideoFrame");
      let tutorialCard = document.getElementById("tutorialCard");
      let tutorialFrame = document.getElementById("tutorialFrame");

      if (entryHeading) {
        entryHeading.textContent = formatEntryTitle(entry);
      }

      if (entryDetails) {
        entryDetails.textContent = formatEntryDetails(entry);
      }

      if (videoSectionTitle) {
        videoSectionTitle.textContent = entry.videoTitle;
      }

      if (mainVideoFrame) {
        mainVideoFrame.src = entry.videoURL;
      }

      if (tutorialCard && tutorialFrame) {
        if (entry.videoType === "Single Step" && entry.tutorialURL !== "") {
          tutorialCard.style.display = "block";
          tutorialFrame.src = entry.tutorialURL;
        } else {
          tutorialCard.style.display = "none";
        }
      }
    }
  }
}

document.addEventListener("DOMContentLoaded", function () {
  toggleFields();
  showAllEntries();
  loadVideoPage();
  loadEditForm();
});