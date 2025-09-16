
// localhost:3000/users/api [GET]
export const GET= async (request: Request, response: Response) => {
    console.log('GET request route handler');

    const users = await fetch('http://jsonplaceholder.typicode.com/users')
        .then(value => value.json());

    console.log(request);
    console.log(response);

    response.headers.set('content-type', 'application/json');
    return Response.json(users);
}

// localhost:3000/users/api [POST]
export const POST = async () => {
    console.log('POST request route handler');
    return Response.json({message: 'Request route handler POST'});
}
