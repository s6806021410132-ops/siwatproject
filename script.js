document.getElementById("getQuoteBtn").addEventListener("click", async () => {
  const quoteText = document.getElementById("quoteText");
  quoteText.innerText = "⏳ กำลังโหลดคำคม...";
  
  try {
    const res = await axios.get("https://api.quotable.io/random");
    quoteText.innerText = `"${res.data.content}" — ${res.data.author}`;
  } catch (err) {
    quoteText.innerText = "❌ โหลดคำคมไม่สำเร็จ กรุณาลองอีกครั้ง";
  }
});