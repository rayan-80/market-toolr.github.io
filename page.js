</> JavaScript
const generateScript = async () => {
    const res = await fetch("/api/generate", {
        method: "POST",
        body: JSON.stringify({
            link,
            style,
            userId: user.id
        })
    });

    const data = await res.json();
    setResult(data.result);
};