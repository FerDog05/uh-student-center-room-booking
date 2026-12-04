// Handles the "Book a Room" form on booking.html.
async function populateRoomSelect() {
  const select = document.getElementById("room-select");
  const rooms = await getRooms();

  for (const room of rooms) {
    const option = document.createElement("option");
    option.value = room.id;
    option.textContent = room.name;
    select.appendChild(option);
  }

  return rooms.length;
}

async function handleBookingSubmit(event) {
  event.preventDefault();

  const form = event.currentTarget;
  const submitButton = form.querySelector('button[type="submit"]');
  if (submitButton.disabled) return;

  const status = document.getElementById("form-status");
  const bookingData = Object.fromEntries(new FormData(form));

  submitButton.disabled = true;
  status.className = "status-message";
  status.textContent = "Saving booking…";

  try {
    await createBooking(bookingData);
    form.reset();
    status.classList.add("success");
    status.textContent = "Booking saved. View it on My Bookings.";
  } catch (error) {
    status.classList.add("error");
    status.textContent = `Could not save the booking. ${error.message}`;
  } finally {
    submitButton.disabled = false;
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  const form = document.getElementById("booking-form");
  const submitButton = form.querySelector('button[type="submit"]');
  const status = document.getElementById("form-status");
  form.addEventListener("submit", handleBookingSubmit);

  try {
    const roomCount = await populateRoomSelect();
    submitButton.disabled = roomCount === 0;
    if (roomCount === 0) status.textContent = "No rooms are available.";
  } catch {
    status.classList.add("error");
    status.textContent = "Could not load rooms. Refresh the page to try again.";
  }
});
