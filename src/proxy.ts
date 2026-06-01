import { withAuth } from "next-auth/middleware";

export default withAuth({
  pages: {
    signIn: "/login",
  },
});

export const config = {
  matcher: [
    "/dashboard/:path*",
    "/interviews/:path*",
    "/analytics/:path*",
    "/settings/:path*",
    "/interview/:path*",
  ],
};
