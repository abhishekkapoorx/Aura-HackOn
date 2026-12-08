import type { NextAuthOptions } from "next-auth"
import CredentialsProvider from "next-auth/providers/credentials"
import bcrypt from "bcrypt"
import { connectToDatabase } from "./mongodb"
import { SellerModel } from "./mongo-models"

export const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" },
      },
      async authorize(credentials) {
        if (!credentials?.email || !credentials?.password) {
          return null
        }

        try {
          await connectToDatabase()
          const seller = await SellerModel.findOne({
            Email: credentials.email.trim().toLowerCase(),
          })
            .select("+Email +HashedPassword")
            .lean()
            .exec()

          if (!seller) {
            return null
          }

          const isValidPassword = await bcrypt.compare(credentials.password, seller.HashedPassword)

          if (!isValidPassword) {
            return null
          }

          return {
            id: seller.SellerId,
            name: seller.SellerDisplayName,
            email: seller.Email,
          }
        } catch (error) {
          console.error("Authentication error:", error)
          return null
        }
      },
    }),
  ],
  session: {
    strategy: "jwt",
  },
  callbacks: {
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id
      }
      return token
    },
    async session({ session, token }) {
      if (token) {
        session.user.id = token.id as string
      }
      return session
    },
  },
  pages: {
    signIn: "/seller/login",
  },
}
