// All requests to the Express backend go through this file.
async function requestJson(path, options) {
  const response = await fetch(path, options);

  if (!response.ok) {
    const body = await response.json().catch(() => null);
    throw new Error(body?.error || `Request failed (HTTP ${response.status}).`);
  }

  return response.json();
}

async function getRooms() {
  return requestJson("/api/rooms");
}

async function getRoomById(id) {
  return requestJson(`/api/rooms/${encodeURIComponent(id)}`);
}

async function getBookings() {
  return requestJson("/api/bookings");
}

async function createBooking(bookingData) {
  return requestJson("/api/bookings", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(bookingData),
  });
}

async function deleteBooking(id) {
  return requestJson(`/api/bookings/${encodeURIComponent(id)}`, { method: "DELETE" });
}
