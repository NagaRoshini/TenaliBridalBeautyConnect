import { db, collection, addDoc } from "./firebase.js";

const bookingForm = document.getElementById("bookingForm");

bookingForm.addEventListener("submit", async (e) => {

    e.preventDefault();

    const name = document.getElementById("name").value;

    const phone = document.getElementById("phone").value;

    const weddingDate =
        document.getElementById("weddingDate").value;

    const packageName =
        document.getElementById("package").value;

    try {

        await addDoc(
            collection(db, "bookings"),
            {
                name: name,
                phone: phone,
                weddingDate: weddingDate,
                package: packageName,
                createdAt: new Date()
            }
        );
        const bookingId =
Math.floor(
    100000 +
    Math.random() * 900000
);

localStorage.setItem(
    "bookingId",
    bookingId
);

localStorage.setItem(
    "bookingSuccess",
    "true"
);

window.location.href =
"booking-success.html";


    } catch (error) {

        console.error(error);

        alert("Booking Failed!");
    }

});