import axios from 'axios';

export async function POST(req) {
    try {
        const body = await req.json();
        const apiUrl = `https://deb.ugc.ac.in/api/DebUniqueID/GetStudentDetails?DebUniqueID=${body.debId}`;
        
        const response = await axios.post(apiUrl, {}, {
            headers: {
                'Content-Type': 'application/json',
                'APIKey': 'fWg8EBqU^96CU&jSLD!vb&W3W6NyCpMm',
                'ClientID': 'GJUST0162_GetStudentDetails',
            },
        });
        return new Response(JSON.stringify(response.data), {
            status: response.status,
            headers: {
                'Content-Type': 'application/json',
            },
        });
    } catch (error) {
        console.log(' POST error:0', error);
        console.log(' POST error:1', error?.response);
        console.log(' POST error:', error?.response?.data || error.message);

        return new Response(
            JSON.stringify({
                error: 'POST request failed',
                details: error?.response?.data || error.message,
            }),
            {
                status: error?.response?.status || 500,
                headers: { 'Content-Type': 'application/json' },
            }
        );
    }
}



// export async function POST(req) {
//     try {
//         const body = await req.json();
//         const apiUrl = `https://deb.ugc.ac.in/api/DebUniqueID/GetStudentDetails?DebUniqueID=${body.debId}`;

//         const response = await fetch(apiUrl, {
//             method: 'POST',
//             headers: {
//                 'Content-Type': 'application/json',
//                 'APIKey': 'fWg8EBqU^96CU&jSLD!vb&W3W6NyCpMm',
//                 'ClientID': 'GJUST0162_GetStudentDetails',
//                 // 'User-Agent': 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/91.0.4472.124 Safari/537.36',
//                 // 'Accept': 'application/json, text/plain, */*',
//                 // 'Accept-Language': 'en-US,en;q=0.9',
//                 // 'Referer': 'https://deb.ugc.ac.in/',
//                 // 'Origin': 'https://deb.ugc.ac.in',
//             },
//             body: JSON.stringify({}),
//         });

//         const data = await response.text();
        
//         console.log("Response status:", response.status);
//         console.log("Response data:", data);

//         // Try to parse as JSON, fallback to text
//         let responseData;
//         try {
//             responseData = JSON.parse(data);
//         } catch {
//             responseData = data;
//         }

//         return new Response(JSON.stringify(responseData), {
//             status: response.status,
//             headers: {
//                 'Content-Type': 'application/json',
//             },
//         });
//     } catch (error) {
//         console.log('POST error:', error);

//         return new Response(
//             JSON.stringify({
//                 error: 'POST request failed',
//                 details: error.message,
//             }),
//             {
//                 status: 500,
//                 headers: { 'Content-Type': 'application/json' },
//             }
//         );
//     }
// }