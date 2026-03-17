</> JavaScript
async function pay(plan) {
    const res = await fetch("/api/checkout", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            email: "user@email.com",
            plan: plan,
        }),
    });

    const data = await res.json();

    window.snap.pay(data.token);
}