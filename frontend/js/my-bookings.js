// my-bookings.js
//
// Renders the list of bookings on my-bookings.html and lets the
// user cancel a booking. Use rooms.js as your reference.

async function renderBookings() {
  const container = document.getElementById("bookings-list");
  const bookings = await getBookings();

  if (bookings.length === 0) {
    container.innerHTML = "<p>No bookings yet.</p>";
    return;
  }

  const rooms = await getRooms();
  container.replaceChildren();

  for (const booking of bookings) {
    const room = rooms.find((room) => room.id === booking.roomId);
    const item = document.createElement("div");
    item.className = "booking-item";

    const details = document.createElement("div");
    const title = document.createElement("h3");
    title.textContent = `${room?.name ?? booking.roomId} — ${booking.clubName}`;

    const time = document.createElement("p");
    time.textContent = `${booking.date}, ${booking.startTime}–${booking.endTime}`;
    details.append(title, time);

    if (booking.purpose) {
      const purpose = document.createElement("p");
      purpose.textContent = booking.purpose;
      details.append(purpose);
    }

    const cancelButton = document.createElement("button");
    cancelButton.type = "button";
    cancelButton.textContent = "Cancel";
    cancelButton.dataset.id = booking.id;
    cancelButton.addEventListener("click", () => handleCancelClick(cancelButton));

    item.append(details, cancelButton);
    container.append(item);
  }
}

async function handleCancelClick(button) {
  const status = document.getElementById("bookings-status");
  const container = document.getElementById("bookings-list");
  button.disabled = true;
  status.textContent = "";
  status.className = "status-message";

  try {
    await deleteBooking(button.dataset.id);
    button.closest(".booking-item").remove();
    if (container.childElementCount === 0) {
      container.innerHTML = "<p>No bookings yet.</p>";
    }
    status.className = "status-message success";
    status.textContent = "Booking canceled.";
  } catch (error) {
    button.disabled = false;
    status.className = "status-message error";
    status.textContent = `Could not cancel the booking. ${error.message}`;
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  try {
    await renderBookings();
  } catch {
    document.getElementById("bookings-list").textContent =
      "Could not load bookings. Refresh the page to try again.";
  }
});
