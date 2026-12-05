const regex = /https:\/\/outlook.office365.com\/owa\/calendar\/[a-zA-Z0-9.@]+\/[a-zA-Z0-9]+\/calendar.ics/
const getOutlookData = async (link) => {
  const request = await fetch(link, {
    headers: {
      'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/134.0.0.0 Safari/537.3'
    }
  });
  return await request.text();
}

export default {
  async fetch(request, env, ctx) {
    const url = new URL(request.url);
    const link = url.searchParams.get('link');
    const isMatched =  regex.test(link);
    if (!isMatched) {
      return new Response(JSON.stringify({
        error: "provided link is not compatable",
      }), {status: 500,headers: {
        'content-type': 'application/json',
      }});
    }
    const data = await getOutlookData(link);
    if (!data) return new Response(JSON.stringify({"error": "no data was found"}), {
      status: 404
    })
    return new Response(data, {
      headers: {
        'Content-Type': 'text/calendar'
      }
    })
  }
};
