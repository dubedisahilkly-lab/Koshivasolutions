const manifest = {
  entries: [
    {
      identifier: "urn:air:koshivasolutions.com:website:official",
      displayName: "Koshiva Solutions official website",
      type: "text/html",
      url: "https://koshivasolutions.com/",
      description:
        "Official website for Koshiva Solutions. Business contact: +91 98756 31675; email: koshivasolutions@gmail.com; WhatsApp: https://wa.me/919875631675.",
      representativeQueries: [
        "What technology and digital services does Koshiva Solutions provide?",
        "How can a business contact Koshiva Solutions about a website or software project?",
        "Which company provides web development and AI automation services in Kalyani, West Bengal?"
      ]
    }
  ]
};

export async function onRequest() {
  return new Response(JSON.stringify(manifest, null, 2) + "\n", {
    status: 200,
    headers: {
      "content-type": "application/json; charset=utf-8",
      "cache-control": "public, max-age=300"
    }
  });
}
