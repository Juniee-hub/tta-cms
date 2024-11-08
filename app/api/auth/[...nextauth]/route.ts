import NextAuth, { AuthOptions } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';

export const authOptions: AuthOptions = {
    providers: [
        CredentialsProvider({
            name: 'Credentials',
            credentials: {
                username: { label: 'User', type: 'text' },
                password: { label: 'Password', type: 'password' },
            },
            authorize: async (credentials) => {
                // Update authentication logic to use 'username' and 'password'
                if (credentials?.username === 'admin' && credentials?.password === '123') {
                    // Return a user object if authentication is successful
                    return { id: '1', name: 'Admin', username: 'admin' };
                }
                // Return null if authentication fails
                return null;
            },
        }),
    ],
    secret: process.env.NEXTAUTH_SECRET, // Ensure this is set in your .env
    session: {
        strategy: 'jwt', // Use JWT for session handling
    },
    pages: {
        signIn: '/auth/login', // Route for login page
        error: '/auth/login', // Redirect to login on errors
    },
    callbacks: {
        async jwt({ token, user }: any) {
            // Add user info to token if user exists
            if (user) {
                token.id = user.id;
                token.name = user.name;
                token.username = user.username; // 'username' will now be recognized by TypeScript
            }
            return token;
        },
        async session({ session, token }: any) {
            // Add token data to session
            session.user = {
                id: token.id, // TypeScript now recognizes 'id'
                name: token.name,
                username: token.username, // TypeScript now recognizes 'username'
            };
            return session;
        },
        async redirect({ url, baseUrl }) {
            return url.startsWith(baseUrl) ? url : baseUrl;
        },
    },
};

const handler = NextAuth(authOptions);
export { handler as GET, handler as POST };
