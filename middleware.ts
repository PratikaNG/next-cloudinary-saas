import { clerkMiddleware,createRouteMatcher } from '@clerk/nextjs/server'
import { NextResponse } from 'next/server';

const isPublicRoute = createRouteMatcher([
    "/sign-in",
    "/sign-up",
    "/",
    "/home"
])

const isPublicApiRoute = createRouteMatcher([
    "/api/video"
])

export default clerkMiddleware(async(auth,req)=>{
    const {userId} = await auth();
    const currentUrl = new URL(req.url);
    const isHomePage = currentUrl.pathname === "/home";
    const isApiRequest = currentUrl.pathname.startsWith("/api")

    // logged in and trying to access public route but not homePage, 
    // publicRoutes has signin and signup, which is not required for a logged in user
    // hence redirect him to home page where videos are available
    if(userId && isPublicRoute(req) && !isHomePage){
        console.log("UID",userId)
        return NextResponse.redirect(new URL("/home",req.url))
    }
    // not logged in
    if(!userId ){
        console.log("Not logged in")

        // user not logged in and trying to access protected route
        if(!isPublicRoute(req) && !isPublicApiRoute(req)){
            console.log("Not logged in 1")
            return NextResponse.redirect(new URL("/sign-in",req.url))
        }

        // user not logged in but requesting protected api
        if(isApiRequest && !isPublicApiRoute(req)){
            console.log("Not logged in 2")
            return NextResponse.redirect(new URL("/sign-in",req.url))
        }

    }
    return NextResponse.next()
})

export const config = {
  matcher: [
    // Skip Next.js internals and all static files, unless found in search params
    '/((?!_next|[^?]*\\.(?:html?|css|js(?!on)|jpe?g|webp|png|gif|svg|ttf|woff2?|ico|csv|docx?|xlsx?|zip|webmanifest)).*)',
    // Always run for API routes
    '/(api|trpc)(.*)',
  ],
}