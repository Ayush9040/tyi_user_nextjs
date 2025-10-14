// export async function middleware(request) {
//   const { pathname } = request.nextUrl;
// console.log(pathname);

//   if (pathname.startsWith('/courses')) {
//     const proxyUrl = `https://tyi-test.theyogainstitute.org${pathname}`;

//     const response = await fetch(proxyUrl);
//     if (!response.ok) {
//       return new Response('Failed to fetch from React app', { status: 502 });
//     }

//     const html = await response.text();

//     return new Response(html, {
//       headers: {
//         'Content-Type': 'text/html',
//       },
//     });
//   }

//   return NextResponse.next();
// }
