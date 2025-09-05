const fetch = (...args) => import('node-fetch').then(({default: fetch}) => fetch(...args));

async function getAudiusHost() {
  try {
    const response = await fetch('https://api.audius.co');
    const hosts = await response.json();
    return hosts.data[0];
  } catch (error) {
    console.error('Failed to fetch Audius hosts:', error);
    return 'https://api.audius.co';
  }
}

exports.handler = async (event, context) => {
  try {
    const hostUrl = await getAudiusHost();
    const apiUrl = `${hostUrl}/v1/tracks/trending?app_name=MY_AWESOME_APP`;
    const response = await fetch(apiUrl);
    const data = await response.json();

    return {
      statusCode: 200,
      body: JSON.stringify(data),
    };
  } catch (error) {
    console.error('Trending API Error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ error: 'Failed to fetch trending tracks' }),
    };
  }
};