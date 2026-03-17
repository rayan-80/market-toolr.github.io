export default async function handler(req, res) {
    const data = req.body;

    if (data.transaction_status === "settlement") {
        // aktifkan user jadi PRO
        console.log("Pembayaran sukses");
    }

    res.status(200).json({ message: "OK" });
}