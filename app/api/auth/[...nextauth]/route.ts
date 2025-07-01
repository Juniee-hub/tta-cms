import NextAuth from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';
import { AuthOptions } from 'next-auth';
import { preFix } from '@/utils/preFix';

const authOptions: AuthOptions = {
    providers: [
        CredentialsProvider({
            name: 'Credentials',
            credentials: {
                username: { label: 'User', type: 'text' },
                password: { label: 'Password', type: 'password' },
            },
            authorize: async (credentials) => {
                if (credentials?.username === 'admin' && credentials?.password === '123') {
                    return { id: '1', name: 'Admin', username: 'admin' }; // Return user data if authenticated
                }
                return null; // Return null if authentication fails
            },
        }),
    ],
    secret: process.env.NEXTAUTH_SECRET, // Make sure to define this in your .env file
    session: {
        strategy: 'jwt', // Use JWT for session management
    },
    pages: {
        signIn: preFix+'/auth/login', // Custom login page route
        error: preFix+'/auth/login', // Redirect to login on errors
    },
    callbacks: {
        async jwt({ token, user }: any) {
            if (user) {
                token.id = user.id;
                token.name = user.name;
                token.username = user.username;
            }
            return token;
        },
        async session({ session, token }: any) {
            session.user = {
                id: token.id,
                name: token.name,
                username: token.username,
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

export { authOptions };
