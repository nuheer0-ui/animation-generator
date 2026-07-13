const response = await fetch("https://integrate.api.nvidia.com/v1/chat/completions", {
  method: "POST",
  headers: {
    "Authorization": "Bearer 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
",
    "Content-Type": "application/json"
  },
  body: JSON.stringify({
    model: "meta/llama-3.1-8b-instruct",
    messages: [{ role: "user", content: "Say hello in 5 words" }]
  })
});

const data = await response.json();
console.log(data.choices[0].message.content);
