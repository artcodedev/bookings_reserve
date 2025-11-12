(async () => {

    for (let i = 0; i < 1; i++) {
        const json = {
            event_id: 2,
            user_id: `user${i}`
        }

        const response = await fetch(`http://{YOUR API}/api/bookings/reserve`, {

            method: "POST",
            body: JSON.stringify(json),
            headers: { "Content-Type": "application/json" },

        });

        const res = await response.json();

        console.log(res);
    }

})()


