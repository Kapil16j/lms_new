import axios from 'axios';

export async function POST(req) {
    try {
        const body = await req.json();

        console.log("body", body)

        const formData = body?.formData;
        const response = await axios.post(`https://deb.ugc.ac.in/api/DebUniqueID/GetAdmissionDetails?DEBuniqueID=${formData?.DEBuniqueID}&CourseName=${formData?.CourseName}&AdmissionDate=${formData?.AdmissionDate}&AdmissionDetails=${formData?.AdmissionDetails}&EnrollmentNumber=${formData?.EnrollmentNumber}&ModeEducation=${formData?.ModeEducation}&Category=${formData?.Category}&GovernmentIdentifier=${formData?.GovernmentIdentifier}&Locality=${formData?.Locality}&Nationality=${formData?.Nationality}&GovernmentIdentifierNumber=${formData?.GovernmentIdentifierNumber}&CountryResidence=${formData?.CountryResidence}&UniversityName=${formData?.UniversityName}`, {}, {
            headers: {
                'Content-Type': 'application/json',
                'APIKey': 'E]A{G+.dNeZhL]advWSv6mFUJTftPJQn',
                'ClientID': 'GJUST0162_GetAdmissionDetails'
            }
        })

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



