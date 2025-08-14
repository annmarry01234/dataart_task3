document.addEventListener("DOMContentLoaded", () => {
  const timeline = document.getElementById("timeline");
  const modal = document.getElementById("modal");
  const modalClose = document.getElementById("modal-close");
  const modalTitle = document.getElementById("modal-title");
  const modalDescription = document.getElementById("modal-description");
  const modalImage = document.getElementById("modal-image");
  const modalYear = document.getElementById("modal-year");

  fetch("data/events.json")
    .then(response => {
      if (!response.ok) throw new Error("Failed to load events.json");
      return response.json();
    })
    .then(events => {
      timeline.innerHTML = ""; // Clear any static items
      events.forEach(event => {
        if (!event.year || !event.title) return; // Skip incomplete events

        const item = document.createElement("div");
        item.className = "timeline-item";

        const marker = document.createElement("div");
        marker.className = "event-marker";

        const label = document.createElement("div");
        label.className = "event-label";
        label.textContent = event.year;

        const content = document.createElement("div");
        content.className = "event-content";
        content.innerHTML = `
          <strong>${event.title}</strong><br>
          <span>${event.category || ""}</span><br>
          <img src="${event.imageURL}" alt="${event.title}" style="max-width:120px; margin:0.5em 0;">
          <p>${event.description}</p>
        `;

        item.appendChild(marker);
        item.appendChild(label);
        item.appendChild(content);

        // Attach click handler to open modal with event details
        item.addEventListener("click", () => {
          modalTitle.textContent = event.title;
          modalDescription.textContent = event.description;
          modalImage.src = event.imageURL;
          modalYear.textContent = event.year;
          modal.classList.add("active");
        });

        timeline.appendChild(item);
      });
    })
    .catch(err => console.error(err));

  modalClose.addEventListener("click", () => {
    modal.classList.remove("active");
  });

  window.addEventListener("click", e => {
    if (e.target === modal) {
      modal.classList.remove("active");
    }
  });
});