import midtransClient from "midtrans-client";

let snap = new midtransClient.Snap({
    isProduction: false,
    serverKey: process.env.MIDTRANS_SERVER_KEY,
});

export default async function handler(req, res) {
    const { email, plan } = req.body;

    const price = plan === "lifetime" ? 149000 : 99000;

    const parameter = {
        transaction_details: {
            order_id: "ORDER-" + Date.now(),
            gross_amount: price,
        },
        customer_details: {
            email: email,
        },
    };

    try {
        const transaction = await snap.createTransaction(parameter);
        res.json({ token: transaction.token });
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
}